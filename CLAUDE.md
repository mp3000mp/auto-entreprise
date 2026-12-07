# CLAUDE.md

Guidance for Claude Code on this repo.

- Don't duplicate the human docs (`README.md`, `CONTRIBUTING.md`, `doc/*.md`) here: this file is read at every task, so it only holds what every task needs.

## Project memory

- At task start, read the indexes `.claude/decisions/README.md` and `.claude/wiki/README.md`, then only the relevant pages: they keep the why and the traps that code and git don't, and each index line says when its page is worth opening.
- Write there only when the user asks or after something significant (rules in each folder's README): a short, accurate memory beats an exhaustive log.

Where does a piece of information go?

1. Needed for every task? → this `CLAUDE.md`
2. Work for later? → a ticket in `backlog/` (rules and skeleton in `backlog/README.md`)
3. A choice made with the user, and its why? → `.claude/decisions/` (never change one without asking)
4. A pitfall or non-obvious fact? → `.claude/wiki/` (fix it yourself when it turns wrong)
5. Readable in the code or in git? → nowhere. When in doubt: nowhere.

Write every rule (here or in the memory) as one bullet in the imperative, followed by its *why* and, when there is one, the trap it avoids: `- Run PHP commands as uid 1000: as root they leave root-owned files in var/ that break the tests.` A rule without its why gets applied to the letter, and "fixed" when it looks odd.

## Overview

Self-hosted app to run a French micro-enterprise: contacts, companies, opportunities, tenders, worked time, costs, incomes and taxes. Login with TOTP 2FA (scheb).

| Folder | Content |
|---|---|
| `backend/` | Symfony 7.4 API, PHP 8.5, API Platform 3, Doctrine ORM 3, MariaDB 11.4, scheb 2FA |
| `frontend/` | Vue 3 + TypeScript, Vite 8, Pinia, Vue Router, Vitest (Node: `frontend/.nvmrc`) |
| `deployment/` | `docker/` = dev env (backend Apache/PHP, `mariadb`, `mariadb_test`, Adminer); `ansible/` = prod deployment (see README) |

- Don't edit `todo.txt` (gitignored) nor treat it as a spec: it is the user's personal notepad.

## Commands

### Backend

- Run the dev stack from `deployment/docker` (it mounts the repo's `backend/` on `/var/www/html`): `backend/compose.yaml` is the Symfony recipe file and is **not** used.

```bash
cd deployment/docker
docker compose up -d mariadb mariadb_test backend
docker compose exec backend composer csd      # PHP CS Fixer dry-run; `cs` to fix
docker compose exec backend composer ps       # PHPStan (level 6)
docker compose exec backend bin/console doctrine:migrations:migrate -n -e test
docker compose exec backend composer tu       # PHPUnit (purges and reloads the alice fixtures)
```

- From the host instead of the container, point `DATABASE_URL` to the test DB on `127.0.0.1:3307` in `backend/.env.test.local`: `backend/.env.test` uses `mariadb_test:3306`, a Docker hostname.

### Frontend

```bash
cd frontend
npm run dev
npm run format:check        # prettier on src/ and .storybook/; `format` to fix
npm run lint                # eslint --fix (`lint:check` = what CI runs)
npm run test:unit -- --run
npm run build               # type-check (vue-tsc) + vite build: the only real type check
npm run storybook           # component gallery on :6006 (stories next to components)
```

### Related tests

- Run only the tests related to what changed, not the whole suite, neither while working nor to say you're done: CI runs everything. If no related test is found, too bad, CI is there.
- **Backend**: `src/X/Foo.php` is tested by `tests/X/FooTest.php`. So the API Platform endpoints of `src/Entity/Foo.php` are tested by `tests/Entity/FooTest.php`, the custom endpoints of `src/Controller/FooController.php` by `tests/Controller/FooControllerTest.php`. Shared base classes are named `*TestCase.php`. Run with `docker compose exec backend bin/phpunit tests/Entity/FooTest.php`.
- **Frontend**: `src/x/Foo.vue` is tested by `src/x/__tests__/Foo.vue.test.ts`, `src/x/foo.ts` by `src/x/__tests__/foo.test.ts`; shared fixtures live in `tests/data` and `tests/utils`. Vitest finds the related tests through the import graph: `npx vitest related <changed files> --run`.

### Writing tests

- Reproduce a bug with a failing test before fixing it: a fix for a problem you never saw fail cannot be verified.
- Revert-verify every new test: put the old code back for a moment and check that the test fails, with the expected error and not another one. A test that also passes on the old code protects existing behaviour, it does not prove the fix. Restore the fix and check `git diff` before going on.
- When a fix has several parts, revert each one on its own: each part needs a test that fails without it.
- Add or adapt tests with every behaviour change: untested code is code CI cannot protect.
- Check that the lines you added or changed are covered by the related tests, comparing the uncovered lines with `git diff`: they are what makes the overall coverage drop, and this needs no full run. Only the related tests count, so a file mostly tested elsewhere looks less covered than it is. CI prints the overall coverage (`composer tuci` and `npm run test:cov`, compared by Codecov).
  - Backend: `.claude/scripts/php-coverage.sh backend/src/X/Foo.php` (paths relative to the current directory or to `backend/`).
  - Frontend: `npx vitest related <files> --run --coverage --coverage.include=<file> --coverage.reporter=text`, one `--coverage.include` per file (a list after the `=` would be taken as test filters).

### Before saying a change is done

- Make the static checks CI runs and the related tests above pass, on the touched part only: workflows only trigger on their own folder.
  - **Backend**: `composer csd`, `composer ps`, migrations in test env if the schema changed (tests run on the test DB, which CI migrates first), related tests
  - **Frontend**: `npm run format:check`, `npm run lint:check`, `npm run type-check` (the only real type check: Vite and Vitest just strip types), related tests

### Hooks (`.claude/settings.json`, details in `.claude/hooks/checks.mjs`)

- After each Edit/Write, the touched file is fixed: prettier (frontend `src/` and `.storybook/`) and eslint `--fix` (frontend), PHP CS Fixer (backend, if the container runs).
- On Stop, if the working tree changed since the last green run: the checks above, part by part, on the changed files. A failure is sent back to you to fix (3 attempts max). If the `backend` container is not running, the backend part is skipped and the user is warned: say so in your summary too, nothing was checked on the PHP side.
- Let the Stop hook run these checks when you finish: run them yourself only to iterate, or when the hook skipped a step or hooks are off. Run by hand just before finishing, they run twice.

## Architecture

- **Backend**: standard CRUD is API Platform, declared on the entities (`#[ApiResource]` operations + serializer `#[Groups]` per `<entity>_list` / `_show` / `_write`). Controllers extending `App\Controller\AbstractController` only add what API Platform doesn't cover (delete with checks, `deletable`, sub-collections, security/2FA). `Service/Request/JsonRequestHelper` validates a body against a JSON schema of `resources/schemas/` (only used by `SecurityController` for now).
- **Public routes**: list a route reachable without login in `PUBLIC` of `tests/Security/AccessControlTest.php`, in the same change as its `access_control` rule: the test fails on any public route nobody listed, which is how a rule missing its `$` gets caught.
- **Statuses**: opportunities and tenders have a status (enum-backed table) and a status log (`OpportunityStatusLog`, `TenderStatusLog`) written by the Doctrine entity listeners in `EventListener/` on persist and status change.
- **Fixtures**: nelmio/alice YAML files in `backend/resources/fixtures/` (`app1.yml` = reference data, `app2.yml` = sample data), loaded by `AppFixtures`; controller tests reload them through `TestUtilsTrait`.
- **Frontend**: one Pinia store per domain in `src/stores/<domain>/` (`index.ts`, `types.ts`, `dto.ts`): a component finds its state by the domain name, and each piece of data has a single owner, so two stores never hold diverging copies; API calls go through `src/misc/api-client.ts`, called by the stores and never by views or components (ESLint `no-restricted-imports`): otherwise a view would fetch data a store already owns. Tests live in `__tests__/` folders next to the code (see Related tests).

## Big changes

- Treat a change as big when it adds a migration, changes an API contract, adds a domain (entity, store), spans backend and frontend, or touches a business or tax rule; the user can force it or skip it in a word. Just do the rest (fixes, small features): on a small diff a review cycle costs more than it catches.
- For a big change, write the plan in `.claude/plans/<topic>.md` with the current vs target behaviour when it is not trivial: the user validates a change of behaviour, not only code, and that is where business regressions hide.
- Run `/review-plan` on your own once the plan is written and wait for the user to settle it; run `/review-code` on your own once the code is done: three reviewers with separate angles catch what one pass anchored on its own plan misses.
- Treat the plan as a working file, not memory: `/review-code` moves out of it what must last, then deletes it, otherwise it drifts from the code.

## Working conventions

- Write commit messages as Conventional Commits (`feat:`, `fix:`, `perf:`, `chore:`, `refactor:`, `docs:`, `security:`). The type of each commit reads at a glance in `git log`.
- Make **one feature or fix per commit**, including what it needs to land: config, fixes required to make it pass, docs, memory and backlog updates. Split only what is unrelated (a dependency upgrade next to a feature, a drive-by refactor). Reading how a feature was built should not mean jumping between 15 commits.
- Give **no AI attribution**: no `Co-Authored-By` trailer and no authorship credit to Claude, Anthropic or any other AI tool in code, commit messages, pull request titles and bodies, or comments. The git history is not an advertising space. Documenting the tooling (`CLAUDE.md`, `.claude/`, a README section on working with Claude Code) is not credit: keep it.
- Commit a big change yourself once the user has settled the `/review-code` report and done the checks by hand: they reviewed it through that report. Anything else, commit only when the user asks: without a review cycle, they review the working tree before anything enters the history.
- If signing fails, stop and ask the user to unlock their GPG key; never bypass signing (`--no-gpg-sign`, `-c commit.gpgsign=false`): unsigned commits would enter the history.
- Never push: it is denied in `.claude/settings.json`, the user pushes. The user reviews before publishing.
- Code conventions not enforced by a tool: constructor properties are promoted, Serializer mapping is attributes, not YAML/XML files (Doctrine mapping already is: ORM 3 has no annotations and `doctrine.yaml` reads attributes; `declare(strict_types=1)` is enforced by PHP CS Fixer).
