#!/bin/bash

# Usage:
#   ./local_build.sh                # builds backend and frontend
#   ./local_build.sh frontend       # builds only the frontend

TARGETS="${*:-backend frontend}"
for t in $TARGETS; do
  if [ "$t" != "backend" ] && [ "$t" != "frontend" ]; then
    echo "Unknown build target: $t (expected backend or frontend)" >&2
    exit 1
  fi
done

set -ex

# get prod variables
reg='(.+): *(.+)'

# get version
line=$(sed -n '/^app_version: /p' vars.yml)
[[ "$line" =~ $reg ]]
version="${BASH_REMATCH[2]}"

# get backend host
line=$(sed -n '/^backend_server_name: /p' vars.yml)
[[ "$line" =~ $reg ]]
backend_host="${BASH_REMATCH[2]}"

# backend: snapshot of the working copy in build/backend, with a vendor/ without dev dependencies.
# Built aside so the local backend/vendor (with dev tools) is never touched.
# One-off container rather than exec: works whether or not the dev stack is up.
# --no-scripts: the local .env is APP_ENV=dev, so the auto cache:clear would boot dev bundles
# just removed by --no-dev; the server clears its own cache (launch role).
# uid 1000 so build/ stays owned by the host user.
if [[ " $TARGETS " == *" backend "* ]]; then
(
build_dir="$(pwd)/build/backend"
mkdir -p "$build_dir" &&
  rsync -a --delete \
    --exclude=/vendor --exclude=/var --exclude=/docs --exclude=/docs_test --exclude=/tests \
    --exclude=/.env.local --exclude='/.env.*.local' --exclude=/config/reference.php \
    ../../backend/ "$build_dir/" &&
  cd ../docker &&
  docker compose run --build --rm --no-deps --user 1000:1000 -e COMPOSER_HOME=/tmp/composer \
    -v "$build_dir:/build" -w /build backend \
    composer install --no-dev --no-scripts --optimize-autoloader --classmap-authoritative
)
fi

# frontend
if [[ " $TARGETS " == *" frontend "* ]]; then
(
cd ../../frontend &&
  echo "VITE_VERSION=$version" > .env.production.local &&
  echo "VITE_BACKEND_BASE_URL=https://$backend_host" >> .env.production.local &&
  npm run build-only
)
fi
