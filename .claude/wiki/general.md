# Wiki: general

## Environment

- `backend/.env.test` points to `mariadb_test:3306` (the Docker hostname). In CI the MariaDB container is named `mariadb_test` and `/etc/hosts` maps it to 127.0.0.1 so the same URL works (`0055b65`). From the host, use port 3307 via `backend/.env.test.local`.
- PHPStan reads the Symfony container from `var/cache/dev/App_KernelDevDebugContainer.xml`: on a fresh checkout run `bin/console cache:warmup --env=dev` first (CI does).
- Each `docker compose` call costs ~3 s on this WSL machine, `docker exec` on the container ~0.05 s: in a script that calls the containers several times, find them with `docker ps --filter label=com.docker.compose.project.working_dir=<repo>/deployment/docker` (as `.claude/scripts/php-coverage.sh` does), otherwise compose's startup dominates the run.
- `backend/compose.yaml` / `compose.override.yaml` come from the Symfony recipe and aren't used: the dev stack is `deployment/docker`.

## Frontend

- Install Storybook pinned to `@^10` (`storybook@^10 @storybook/vue3-vite@^10 @storybook/addon-docs@^10`): Storybook 11 (2026-12) requires TypeScript ≥ 5.9 and the repo is on `~5.6`, so an unpinned install fails with ERESOLVE. Moving to 11 means bumping TypeScript and vue-tsc first.
