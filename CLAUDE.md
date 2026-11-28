# CLAUDE.md

Guidance for Claude Code on this repo. Human docs live in `README.md`, `CONTRIBUTING.md` and `doc/*.md`; don't duplicate them here.

## Project memory

At task start, read the indexes `.claude/decisions/README.md` and `.claude/wiki/README.md`, then only the relevant pages. Write only when the user asks or after something significant (rules in each folder's README). Where does a piece of information go?

1. Needed for every task? → this `CLAUDE.md`
2. Work for later? → a ticket in `backlog/` (rules and skeleton in `backlog/README.md`)
3. A choice made with the user, and its why? → `.claude/decisions/` (never change one without asking)
4. A pitfall or non-obvious fact? → `.claude/wiki/` (fix it yourself when it turns wrong)
5. Readable in the code or in git? → nowhere. When in doubt: nowhere.

## Overview

Self-hosted app to run a French micro-enterprise: contacts, companies, opportunities, tenders, worked time, costs, incomes and taxes. Login with TOTP 2FA (scheb).

| Folder | Content |
|---|---|
| `backend/` | Symfony 7.4 API, PHP 8.5, API Platform 3, Doctrine ORM 3, MariaDB 11.4, scheb 2FA |
| `frontend/` | Vue 3 + TypeScript, Vite 8, Pinia, Vue Router, Vitest (Node: `frontend/.nvmrc`) |
| `deployment/` | `docker/` = dev env (backend Apache/PHP, `mariadb`, `mariadb_test`, Adminer); `ansible/` = prod deployment (see README) |

`todo.txt` (gitignored) is the user's personal notepad: not a spec, don't edit it.

## Commands

### Backend

The dev stack runs from `deployment/docker` (the repo's `backend/` is mounted on `/var/www/html`). `backend/compose.yaml` is the Symfony recipe file and is **not** used.

```bash
cd deployment/docker
docker compose up -d mariadb mariadb_test backend
docker compose exec backend composer csd      # PHP CS Fixer dry-run; `cs` to fix
docker compose exec backend composer ps       # PHPStan (level 6)
docker compose exec backend bin/console doctrine:migrations:migrate -n -e test
docker compose exec backend composer tu       # PHPUnit (purges and reloads the alice fixtures)
```

From the host instead of the container, the test DB is on `127.0.0.1:3307`: override `DATABASE_URL` in `backend/.env.test.local`.

### Frontend

```bash
cd frontend
npm run dev
npm run format:check        # prettier on src/; `format` to fix
npm run lint                # eslint --fix (`lint:check` = what CI runs)
npm run test:unit -- --run
npm run build               # type-check (vue-tsc) + vite build: the only real type check
```

### Related tests

Don't run the whole suite while working, nor to say you're done: run the tests related to what changed, CI runs everything. If no related test is found, too bad, CI is there.
- **Backend**: `src/X/Foo.php` is tested by `tests/X/FooTest.php`. So the API Platform endpoints of `src/Entity/Foo.php` are tested by `tests/Entity/FooTest.php`, the custom endpoints of `src/Controller/FooController.php` by `tests/Controller/FooControllerTest.php`. Shared base classes are named `*TestCase.php`. Run with `docker compose exec backend bin/phpunit tests/Entity/FooTest.php`.
- **Frontend**: `src/x/Foo.vue` is tested by `src/x/__tests__/Foo.vue.test.ts`, `src/x/foo.ts` by `src/x/__tests__/foo.test.ts`; shared fixtures live in `tests/data` and `tests/utils`. Vitest finds the related tests through the import graph: `npx vitest related <changed files> --run`.

### Before saying a change is done

On the touched part (workflows only trigger on their own folder): the static checks CI runs, plus the related tests above.
- **Backend**: `composer csd`, `composer ps`, migrations in test env if the schema changed, related tests
- **Frontend**: `npm run format:check`, `npm run lint:check`, `npm run type-check`, related tests

## Architecture

- **Backend**: standard CRUD is API Platform, declared on the entities (`#[ApiResource]` operations + serializer `#[Groups]` per `<entity>_list` / `_show` / `_write`). Controllers extending `App\Controller\AbstractController` only add what API Platform doesn't cover (delete with checks, `deletable`, sub-collections, security/2FA). `Service/Request/JsonRequestHelper` validates a body against a JSON schema of `resources/schemas/` (only used by `SecurityController` for now).
- **Statuses**: opportunities and tenders have a status (enum-backed table) and a status log (`OpportunityStatusLog`, `TenderStatusLog`) written by the Doctrine entity listeners in `EventListener/` on persist and status change.
- **Fixtures**: nelmio/alice YAML files in `backend/resources/fixtures/` (`app1.yml` = reference data, `app2.yml` = sample data), loaded by `AppFixtures`; controller tests reload them through `TestUtilsTrait`.
- **Frontend**: one Pinia store per domain in `src/stores/<domain>/` (`index.ts`, `types.ts`, `dto.ts`); API calls go through `src/misc/api-client.ts`. Tests live in `__tests__/` folders next to the code (see Related tests).

## Working conventions

- Conventional Commits (`feat:`, `fix:`, `perf:`, `chore:`, `refactor:`, `docs:`, `security:`).
- **One concern per commit**: never bundle unrelated changes; split the working tree into several commits if needed.
- Never push: it is denied in `.claude/settings.json`, the user pushes.
- Write code in the style of the neighbouring code (PHP: `declare(strict_types=1)`, promoted constructor properties, Doctrine/Serializer attributes).
