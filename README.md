# Solution Numérique — Site vitrine

Site vitrine de **Solution Numérique** (Bamako, Mali), construit avec React Native / Expo Router et exporté en site statique.

## Développement

```bash
npm install
npm start        # serveur de développement Expo
npm run web      # version web
npm run typecheck
```

## Build statique

```bash
npm run build    # génère le dossier dist/
```

## Déploiement Docker

```bash
docker compose up -d --build
```

Le conteneur `vitrine_solutionnumerique` sert l'export statique via Nginx sur le réseau externe `webnet`.

## Structure

- `app/` : routes Expo Router, document HTML (`+html.tsx`), layout.
- `src/components/` : sections de la page (Hero, Services, Projets, Contact…).
- `src/data/projects.ts` : liste des projets et filtres.
- `src/theme.ts` : palette et typographie.
- `assets/` : logos.
