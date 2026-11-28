Frontend
========

Vue 3 + TypeScript, Vite, Pinia, Vitest. Version de Node : `frontend/.nvmrc`.

Installation
------------

Depuis `frontend/` :

```shell
npm install
# l'URL de l'API est dans .env (VITE_BACKEND_BASE_URL), à surcharger dans .env.local si besoin
npm run dev
```

Vérifications
-------------

La CI lance, dans cet ordre :

```shell
npm run format:check   # prettier (npm run format pour corriger)
npm run lint:check     # eslint (npm run lint pour corriger)
npm run test:cov       # vitest + couverture (npm run test:unit en mode watch)
npm run build          # vue-tsc (type-check) + vite build
```

`npm run type-check` (vue-tsc) est le seul vrai contrôle des types : Vite et Vitest se contentent de les retirer.
