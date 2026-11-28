# Wiki: general

## Environment

- `backend/.env.test` points to `mariadb_test:3306` (the Docker hostname). In CI the MariaDB container is named `mariadb_test` and `/etc/hosts` maps it to 127.0.0.1 so the same URL works (`0055b65`). From the host, use port 3307 via `backend/.env.test.local`.
- PHPStan reads the Symfony container from `var/cache/dev/App_KernelDevDebugContainer.xml`: on a fresh checkout run `bin/console cache:warmup --env=dev` first (CI does).
- `backend/compose.yaml` / `compose.override.yaml` come from the Symfony recipe and aren't used: the dev stack is `deployment/docker`.
