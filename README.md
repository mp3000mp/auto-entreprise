# Gestion de micro entreprise

Manage your contacts, opportunities, tenders, incomes, taxes and costs in this amazing application. 

[![In Progress](https://img.shields.io/badge/in%20progress-yes-red)](https://img.shields.io/badge/in%20progress-yes-red)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-22.x-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![PHP](https://img.shields.io/badge/php-8.5-777BB4?logo=php&logoColor=white)](https://www.php.net/)

[![backend](https://github.com/mp3000mp/auto-entreprise/actions/workflows/backend.yml/badge.svg)](https://github.com/mp3000mp/auto-entreprise/actions/workflows/backend.yml)
[![codecov](https://codecov.io/gh/mp3000mp/auto-entreprise/graph/badge.svg?token=Z08REIAIKM&flag=backend)](https://app.codecov.io/gh/mp3000mp/auto-entreprise?flags%5B0%5D=backend)

[![frontend](https://github.com/mp3000mp/auto-entreprise/actions/workflows/frontend.yml/badge.svg)](https://github.com/mp3000mp/auto-entreprise/actions/workflows/frontend.yml)
[![codecov](https://codecov.io/gh/mp3000mp/auto-entreprise/graph/badge.svg?token=Z08REIAIKM&flag=frontend)](https://app.codecov.io/gh/mp3000mp/auto-entreprise?flags%5B0%5D=frontend)

This is just a POC.


## Features

- **Contact/company** — todo

todo: screenshots

- **Opportunity/tender** — todo

todo: screenshots

- **TODO** — todo

todo: screenshots


## Self hosted deployment


Clone this repository
```
git clone https://github.com/mp3000mp/auto-entreprise.git
```

- change deployment/ansible/inventory/hosts
- copy deployment/ansible/vars.example.yml to deployment/ansible/vars.yml and change variables


```shell
cd deployment/ansible
# first install, or after a vhost template change (needs sudo on the host)
ansible-playbook apache.yml
# everything
ansible-playbook site.yml
# backend code only (rsync, migrations, cache)
ansible-playbook site.yml --tags backend
# frontend code only
ansible-playbook site.yml --tags frontend
# infra only (docker config, rebuild PHP image with the latest patch, compose up)
ansible-playbook site.yml --tags infra
```

Run `--tags infra` regularly and on every PHP security advisory: the backend image follows `php:8.5-apache` and only picks up new patches when rebuilt. Code changes that need a new PHP extension or php.ini option require `--tags infra,backend`.

`site.yml` runs `local_build.sh` itself first: a snapshot of the backend with a `--no-dev` vendor in `deployment/ansible/build/backend` (your local `backend/vendor` is left untouched), then the front build. The shipped code, `vendor/` and `dist/` always match the working copy.


## Contributing

Contributions are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).


## License

[MIT](LICENSE)

