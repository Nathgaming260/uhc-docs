# Nath UHC – Documentation

Site VitePress regroupant les documentations de **DC UHC** et de **Code Lyoko UHC**, migrées depuis GitBook.

## Lancer le site

Prérequis : [Node.js](https://nodejs.org) 20 ou plus. Aucun compte n'est nécessaire.

```bash
npm install
npm run docs:dev      # serveur local : http://localhost:5173
npm run docs:build    # génère le site statique dans docs/.vitepress/dist
npm run docs:preview  # prévisualise le build
```

## Images

Les images pointent pour l'instant vers leurs adresses d'origine (GitBook, Pinterest…). Pour les **télécharger dans le projet** et ne plus dépendre de ces sites :

```bash
npm run images
```

Le script copie chaque image dans `docs/public/images/` et réécrit les liens. Les images qui échouent restent inchangées.

## Structure

```
docs/
├── index.md                 Page d'accueil
├── dc-uhc/                  Mode DC UHC
│   ├── explications.md
│   └── roles/               justice-league, villains, legion-of-doom, neutres, items
├── code-lyoko-uhc/          Mode Code Lyoko UHC
│   ├── role/                Lyoko Guerriers, William, xana/
│   ├── special/
│   └── item/
└── .vitepress/
    ├── config.mts           Navigation, sidebars, recherche
    └── theme/               Thème (custom.css) et composants Vue
```

## Ajouter une page

1. Crée un fichier `.md` dans le bon dossier avec un en-tête :

   ```md
   ---
   title: Nom du rôle
   description: Phrase courte.
   ---

   # Nom du rôle

   <CampBadge camp="justice" />
   ```

2. Ajoute-la dans la sidebar de `docs/.vitepress/config.mts`.

Camps disponibles pour `CampBadge` : `justice`, `villains`, `legion`, `neutre`, `lyoko`, `solo`, `xana`.

Encadrés : `::: info`, `::: tip`, `::: warning`, `::: danger`.

## Déploiement (GitHub Pages)

Le workflow `.github/workflows/deploy.yml` construit et publie le site à chaque push sur `main`.
Dans GitHub : **Settings → Pages → Source : GitHub Actions**.

Pour un autre hébergeur (Netlify, Vercel) : commande de build `npm run docs:build`, dossier de sortie `docs/.vitepress/dist`.
Si le site n'est pas à la racine du domaine, définis la variable `BASE_URL` (par exemple `/mon-depot/`).

## Fichiers de suivi

- `CHANGELOG_CORRECTIONS.md` : ce qui a été corrigé pendant la migration.
- `A_VERIFIER.md` : passages ambigus à valider avant publication.
