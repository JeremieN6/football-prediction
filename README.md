src/
# FootPrediction

Front-end Vue 3 pour explorer des prédictions de matchs de football, consulter les probabilités relatives à chaque résultat et suivre la précision des pronostics issus de l'API Football Prediction.

## Fonctionnalites

- Liste des rencontres avec probabilites 1 / N / 2, doubles chances, BTTS et over/under 2.5
- Resume prediction vs resultat final avec badge indiquant si le pronostic etait correct
- Filtres par date ISO, federation, cluster et competition
- Indicateur de confiance estimee calcule a partir de la probabilite la plus forte
- Mode demo local pour travailler sans consommer le quota RapidAPI

## Stack technique

- Vue 3 (Composition API)
- Vite 5
- Tailwind CSS v4 et Flowbite Vue 0.2.2
- Vue Router
- Axios

## Prerequis

- Node.js 18 ou plus
- Cle RapidAPI valide (sauf utilisation du mode demo)

## Installation

```bash
npm install
```

## Scripts

- `npm run dev` : lance le serveur de developpement (http://localhost:5173)
- `npm run build` : cree le bundle de production dans `dist/`
- `npm run preview` : sert le bundle de production localement

## Variables d'environnement

Ajoutez un fichier `.env` ou `.env.local` a la racine :

```dotenv
VITE_RAPIDAPI_KEY=your_rapidapi_key
VITE_USE_PREDICTION_MOCKS=false
```

- `VITE_RAPIDAPI_KEY` : cle RapidAPI pour `football-prediction-api`.
- `VITE_USE_PREDICTION_MOCKS` : mettez `true` pour forcer le chargement des jeux de donnees locaux (pas d'appels reseau).
  - L'application bascule automatiquement sur ces mocks quand le quota RapidAPI est depasse et affiche un badge d'information.

## Mode demo

Les reponses d'exemple sont disponible dans `src/assets/mocks/` :

- `predictions_list.json` reproduit la reponse du listing quotidien
- `prediction_details.json` fournit les probabilites detaillees par id de match

## Structure principale

```

├── assets/
│   └── mocks/                     # Jeux de donnees pour le mode demo
├── components/
│   ├── Landing/                   # Sections marketing de la landing page
│   └── Predictions/               # Cartes, filtres et skeletons du tableau de bord
├── pages/
│   ├── LandingPage.vue            # Page de presentation
│   └── PredictionsPage.vue        # Interface principale des matchs
├── services/                      # Fonctions reseau/utilitaires specifiques
├── composables/                   # Hooks reutilisables (etat, data helpers)
├── router.js
├── main.js
└── style.css
```

## Endpoints utilises

- `GET /api/v2/predictions` : liste des matchs du jour selon date/federation
- `GET /api/v2/predictions/{id}` : detail d'un match (probabilites, statut, score)

Surveillez votre consommation RapidAPI : en cas de depassement, activez le mode demo pour eviter d'epuiser votre quota.

## Ressources

- [Football Prediction API sur RapidAPI](https://rapidapi.com/boggio-analytics/api/football-prediction)
- [Documentation Vue.js](https://vuejs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Flowbite Vue](https://flowbite-vue.com/)
## ApexCharts
