import { createRouter, createWebHistory } from 'vue-router'
import LandingPage from './pages/LandingPage.vue'
import FonctionnalitePage from './pages/FonctionnalitePage.vue'
import BlogPage from './pages/BlogPage.vue'
import BlogContentPage from './pages/BlogContentPage.vue'
import PolitiqueConfidentialitePage from './pages/PolitiqueConfidentialitePage.vue'
import Success from './pages/stripe/Success.vue'
import Cancel from './pages/stripe/Cancel.vue'
import PredictionsPage from './pages/PredictionsPage.vue'

const routes = [
  {
    path: '/',
    component: LandingPage,
    meta: {
      title: 'FootPredict | Prédiction de match de football',
      description: 'Découvrez le meilleur outil pour prédire vos matchs de football.'
    }
  },
    { path: '/fonctionnalites', component: FonctionnalitePage,
    meta: {
      title: 'FootPredict | Fonctionnalités',
      description: 'Découvrez les fonctionnalités de FootPredict : prédictions de vos matchs de football.'
    }
   },
   { path: '/blog', component: BlogPage,
    meta: {
      title: 'FootPredict | Blog',
      description: 'Conseils et articles autour de l\'outil pour prédire vos matchs de football.'
    }
   },
   { path: '/blog/:slug', name: 'BlogContent', component: BlogContentPage,
    meta: {
      title: 'FootPredict | Article',
      description: 'Lecture d’un article du blog FootPredict : informations et conseils en tout genre.'
    }
   },
   { path: '/predictions', component: PredictionsPage,
    meta: {
      title: 'FootPrediction | Prédictions de matchs',
      description: 'Consultez les probabilités de victoire, nul ou défaite grâce aux données Football Prediction.'
    }
   },
   { path: '/politique-de-confidentialite', component: PolitiqueConfidentialitePage,
    meta: {
      title: 'FootPredict | Politique de confidentialité',
      description: 'En savoir plus sur la collecte, l’utilisation et la protection de vos données sur FootPredict.'
    }
   },
   { path: '/success', component: Success,
    meta: {
      title: 'FootPredict | Paiement réussi',
      description: 'Merci pour votre soutien ! Votre paiement a été confirmé et votre accès est activé.'
    }
   },
   { path: '/cancel', component: Cancel,
    meta: {
      title: 'FootPredict | Paiement annulé',
      description: 'Le paiement a été annulé. Vous pouvez réessayer à tout moment depuis la page de souscription.'
    }
   },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router
