#!/usr/bin/env bash
# Coverage of PHP files by their related tests only (src/X/Foo.php -> tests/X/FooTest.php).
# Usage, from anywhere: .claude/scripts/php-coverage.sh backend/src/X/Foo.php [...]
# Prints, for each file, the covered lines and the numbers of the uncovered ones, to compare
# with `git diff`. Only the related tests count: a file mostly tested elsewhere looks less
# covered than it is.
set -euo pipefail

root=$(cd "$(dirname "$0")/../.." && pwd)

[ $# -gt 0 ] || { echo "usage: $0 backend/src/X/Foo.php [...]" >&2; exit 2; }

files=() classes=()
for arg in "$@"; do
  # relative to the current directory (./backend/src/..., ../backend/src/...), else to backend/
  p=$(realpath -m -- "$arg")
  case $p in "$root"/backend/*) f=${p#"$root"/backend/} ;; *) f=${arg#backend/} ;; esac
  case $f in src/*.php) ;; *) echo "skipped (not in backend/src): $arg" >&2; continue ;; esac
  t="tests/${f#src/}"; t="${t%.php}Test.php"
  if [ ! -f "$root/backend/$t" ]; then echo "no related test for $f ($t missing)" >&2; continue; fi
  files+=("$f")
  c="App\\Tests\\${t#tests/}"; c="${c%.php}"; classes+=("${c//\//\\}")
done
[ ${#files[@]} -gt 0 ] || exit 1

# plain `docker` with the compose labels, not `docker compose`: each compose call costs ~3 s
# (WSL), which made up most of the run time. Checked first: PHPUnit's output is hidden below,
# so a stopped container would read as failing tests.
running=$(docker ps --filter "label=com.docker.compose.project.working_dir=$root/deployment/docker" \
  --format '{{.Label "com.docker.compose.service"}} {{.ID}}')
for s in backend mariadb_test; do
  grep -q "^$s " <<<"$running" \
    || { echo "$s container not running (deployment/docker: docker compose up -d)" >&2; exit 1; }
done
backend=$(awk '$1 == "backend" {print $2}' <<<"$running")

# one report per run, removed even when a step fails
report="/tmp/php-coverage-$$.xml"
trap 'docker exec "$backend" rm -f "$report"' EXIT

# PHPUnit only takes one path: filter by class, like the Stop hook
filter=$(IFS='|'; echo "/^(${classes[*]//\\/\\\\})::/")
if ! out=$(docker exec "$backend" bin/phpunit --coverage-clover "$report" --filter "$filter" 2>&1); then
  tail -n 40 <<<"$out" >&2
  echo "the related tests fail (end of PHPUnit's output above)" >&2
  exit 1
fi

docker exec -i "$backend" php -- "$report" "${files[@]}" <<'PHP'
<?php
[, $clover] = $argv;
$xml = simplexml_load_file($clover);
foreach (array_slice($argv, 2) as $file) {
    $nodes = $xml->xpath(sprintf('//file[@name="/var/www/html/%s"]', $file));
    if (!$nodes) {
        echo "$file: not in the report\n";
        continue;
    }
    $uncovered = [];
    foreach ($nodes[0]->line as $line) {
        if ('stmt' === (string) $line['type'] && 0 === (int) $line['count']) {
            $uncovered[] = (int) $line['num'];
        }
    }
    // 76,77,78,80 -> 76-78,80
    $ranges = [];
    foreach ($uncovered as $n) {
        $last = array_key_last($ranges);
        if (null !== $last && $ranges[$last][1] === $n - 1) {
            $ranges[$last][1] = $n;
        } else {
            $ranges[] = [$n, $n];
        }
    }
    $m = $nodes[0]->metrics;
    printf("%s: %d/%d lines covered; uncovered: %s\n", $file, $m['coveredstatements'], $m['statements'],
        $ranges ? implode(',', array_map(fn ($r) => $r[0] === $r[1] ? $r[0] : "$r[0]-$r[1]", $ranges)) : 'none');
}
PHP
