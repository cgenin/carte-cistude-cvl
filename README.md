# Carte de la cistude d'Europe en Centre-Val de Loire

Carte interactive des observations de la cistude d'Europe (*Emys orbicularis*) et des
communes colorées selon la période de la dernière observation.

Application **Vue 3 + [Quasar](https://quasar.dev/) + [Leaflet](https://leafletjs.com/)**,
publiée sur https://assoepimethee.github.io/carte-cistude-cvl/.

## Développement

Il faut Node 24 (voir `.nvmrc`) :

```bash
nvm use
npm install
npm run dev        # serveur de développement
npm run typecheck  # vérification TypeScript
npm run build      # build de production dans dist/spa
```

## Organisation

| Fichier | Rôle |
|---|---|
| `public/data/*.js` | Données exportées depuis QGIS par qgis2web (GeoJSON dans une variable JS) |
| `src/map/config.ts` | Couleurs, légende, champs des popups, emprise, fond IGN |
| `src/components/CistudeMap.vue` | Carte Leaflet et ses couches |
| `src/components/LayerPanel.vue` | Panneau des couches et légende |
| `src/map/*.ts` | Chargement des données, popups, croix « + », vue dans l'URL (`#zoom/lat/lng`) |

## Mettre à jour les données

1. Dans QGIS, refaire l'export qgis2web (Leaflet).
2. Copier seulement les fichiers de son dossier `data/` dans `public/data/`, sous le même nom.
3. Si de nouvelles valeurs de `periode` ou de `Precision` apparaissent, ou si les attributs
   changent, adapter `src/map/config.ts`.

## Publication

Chaque push sur `main` déclenche le workflow `.github/workflows/deploy.yml`, qui construit le
site et le publie sur GitHub Pages. Dans les réglages du dépôt, il faut une seule fois choisir
**Settings → Pages → Source : GitHub Actions**.
