# Decisions: general

Newest first. Entries before 2026-11-28 were reconstructed from git history and code.

- **2026-12-01**: Claude Code auto memory off (`autoMemoryEnabled: false` in `.claude/settings.json`). The project memory is `.claude/decisions/` and `.claude/wiki/`: versioned, reviewed with the code and shared by every checkout, whereas auto memory is local to one machine and would hold a second, diverging copy.
- **2026-10-26** (`3dabab0`): backend image built on `php:8.5-apache`, multi-stage (`dev` adds pcov for coverage, `prod` is the default target). Prod only gets PHP security patches when the image is rebuilt, hence `ansible-playbook site.yml --tags infra` to run regularly and on every PHP advisory (README).
- **2026-10-26** (`3dabab0`): `session.upload_progress.enabled = 0` in both dev and prod `php.ini`, as a mitigation for CVE-2026-115560. Remove it once fixed in PHP.
- **2026-10-26** (`3dabab0`): `site.yml` runs `local_build.sh` first: a backend snapshot with a `--no-dev` vendor in `deployment/ansible/build/backend` plus the front build, so what ships always matches the working copy and the local `backend/vendor` is untouched.
- **2023-12-07** (`1d3aa4c`): login protected by TOTP 2FA (scheb/2fa-bundle).
