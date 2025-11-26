<template>
    <!-- FAQ -->
<section class="bg-gray-50 dark:bg-gray-900">
    <div class="py-8 px-4 mx-auto max-w-screen-xl sm:py-16 lg:px-6">
        <h2 class="mb-8 text-4xl tracking-tight font-extrabold text-gray-900 dark:text-white">Questions fréquentes
        </h2>
        <div class="grid pt-8 text-left border-t border-gray-200 md:gap-16 dark:border-gray-700 md:grid-cols-2">
            <div>
                <div class="mb-10">
                    <h3 class="flex items-center mb-4 text-lg font-medium text-gray-900 dark:text-white">
                        <svg class="flex-shrink-0 mr-2 w-5 h-5 text-gray-500 dark:text-gray-400" fill="currentColor"
                            viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                            <path fill-rule="evenodd"
                                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z"
                                clip-rule="evenodd"></path>
                        </svg>
                        ⚙️ Comment fonctionne FootPredict™ ?
                    </h3>
                    <p class="text-gray-500 dark:text-gray-400">FootPredict™ analyse les statistiques récentes des équipes, leurs confrontations directes, et d’autres indicateurs de performance pour estimer le résultat le plus probable d’un match.
Chaque pronostic est calculé à partir de modèles statistiques et d’algorithmes d’intelligence artificielle, mis à jour en temps réel avant chaque rencontre.</p>
                </div>
                <div class="mb-10">
                    <h3 class="flex items-center mb-4 text-lg font-medium text-gray-900 dark:text-white">
                        <svg class="flex-shrink-0 mr-2 w-5 h-5 text-gray-500 dark:text-gray-400" fill="currentColor"
                            viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                            <path fill-rule="evenodd"
                                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z"
                                clip-rule="evenodd"></path>
                        </svg>
                        📊 Les prédictions sont-elles vraiment fiables ?
                    </h3>
                    <p class="text-gray-500 dark:text-gray-400">Nos prédictions reposent sur des données objectives : forme actuelle, efficacité offensive et défensive, résultats récents, contexte du match (domicile/extérieur), blessures et autres facteurs clés.
Nous affichons aussi un taux de confiance pour que vous sachiez immédiatement si la prédiction est plutôt sûre ou incertaine.</p>
                </div>
                <div class="mb-10">
                    <h3 class="flex items-center mb-4 text-lg font-medium text-gray-900 dark:text-white">
                        <svg class="flex-shrink-0 mr-2 w-5 h-5 text-gray-500 dark:text-gray-400" fill="currentColor"
                            viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                            <path fill-rule="evenodd"
                                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z"
                                clip-rule="evenodd"></path>
                        </svg>
                       🧠 L’application utilise-t-elle l’intelligence artificielle ?
                    </h3>
                    <p class="text-gray-500 dark:text-gray-400">
                        Oui. FootPredict™ s’appuie sur un moteur d’analyse intelligent qui apprend en continu à partir des résultats passés.
Plus la base de données grandit, plus les prédictions deviennent précises. C’est ce qui rend l’outil utile aussi bien pour les passionnés de football que pour les amateurs de paris sportifs.
                        <RouterLink to="/predictions" class="font-semibold text-primary-600 dark:text-primary-500 hover:underline"
                            target="_blank" rel="noreferrer">Cliquez ici pour essayer</RouterLink>.</p>
                </div>
                <div class="mb-10">
                    <h3 class="flex items-center mb-4 text-lg font-medium text-gray-900 dark:text-white">
                        <svg class="flex-shrink-0 mr-2 w-5 h-5 text-gray-500 dark:text-gray-400" fill="currentColor"
                            viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                            <path fill-rule="evenodd"
                                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z"
                                clip-rule="evenodd"></path>
                        </svg>
                        🔍 Quelles données puis-je consulter ?
                    </h3>
                    <p class="text-gray-500 dark:text-gray-400">
                        Pour chaque match, vous pouvez explorer :<br><br>
                        <ol class="text-gray-500 dark:text-gray-400">
                            <li>Les statistiques des 10 derniers matchs des deux équipes.</li>
                            <li>Les performances à domicile et à l’extérieur.</li>
                            <li>L’historique des confrontations directes (Head to Head).</li>
                            <li>Les probabilités de victoire, de match nul ou de défaite.</li>
                            <li>Le score prévisionnel le plus probable.</li>
                        </ol>
                    </p>
                </div>
            </div>
            <div>
                <div class="mb-10">
                    <h3 class="flex items-center mb-4 text-lg font-medium text-gray-900 dark:text-white">
                        <svg class="flex-shrink-0 mr-2 w-5 h-5 text-gray-500 dark:text-gray-400" fill="currentColor"
                            viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                            <path fill-rule="evenodd"
                                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z"
                                clip-rule="evenodd"></path>
                        </svg>
                        🌍 Quelles compétitions sont disponibles ?
                    </h3>
                    <p class="text-gray-500 dark:text-gray-400">
                        FootPredict™ couvre les principales ligues et compétitions mondiales :
                        Ligue 1, Premier League, Serie A, La Liga, Bundesliga, Champions League, Europa League, ainsi que plusieurs championnats internationaux et locaux.
                        De nouvelles ligues sont ajoutées régulièrement.
                    </p>
                </div>
                <div class="mb-10">
                    <h3 class="flex items-center mb-4 text-lg font-medium text-gray-900 dark:text-white">
                        <svg class="flex-shrink-0 mr-2 w-5 h-5 text-gray-500 dark:text-gray-400" fill="currentColor"
                            viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                            <path fill-rule="evenodd"
                                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z"
                                clip-rule="evenodd"></path>
                        </svg>
⏱️ À quelle fréquence les données sont-elles mises à jour ?
                    </h3>
                    <p class="text-gray-500 dark:text-gray-400">Les données sont mises à jour plusieurs fois par jour via notre API partenaire.
Les statistiques, résultats et probabilités sont ajustés automatiquement dès qu’un match se termine ou qu’un nouvel élément impacte les performances des équipes.</p>
                </div>
                <div class="mb-10">
                    <h3 class="flex items-center mb-4 text-lg font-medium text-gray-900 dark:text-white">
                        <svg class="flex-shrink-0 mr-2 w-5 h-5 text-gray-500 dark:text-gray-400" fill="currentColor"
                            viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                            <path fill-rule="evenodd"
                                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z"
                                clip-rule="evenodd"></path>
                        </svg>
                       💸 FootPredict™ est-il gratuit ?
                    </h3>
                    <p class="text-gray-500 dark:text-gray-400">
                        Oui, l’accès de base est 100 % gratuit : vous pouvez consulter les prédictions et les statistiques principales sans inscription. <br><br>
                        Une version Premium proposera bientôt :
                        <ul class="text-gray-500 dark:text-gray-400"> <br>
                            <li>Des prédictions avancées par IA.</li>
                            <li>Des alertes personnalisées sur vos équipes favorites.</li>
                            <li>Des analyses détaillées pour les parieurs réguliers.</li>
                        </ul>
                    </p>
                </div>
                <div class="mb-10">
                    <h3 class="flex items-center mb-4 text-lg font-medium text-gray-900 dark:text-white">
                        <svg class="flex-shrink-0 mr-2 w-5 h-5 text-gray-500 dark:text-gray-400" fill="currentColor"
                            viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                            <path fill-rule="evenodd"
                                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z"
                                clip-rule="evenodd"></path>
                        </svg>
                        🔔 Puis-je recevoir des alertes ou suivre mes équipes préférées ?
                    </h3>
                    <p class="text-gray-500 dark:text-gray-400">Oui. Vous pouvez bientôt suivre vos clubs favoris et activer des alertes personnalisées pour être averti dès qu’une nouvelle prédiction est disponible ou que les probabilités changent avant un match important.</p>
                </div>

                <div class="mb-10">
                    <h3 class="flex items-center mb-4 text-lg font-medium text-gray-900 dark:text-white">
                        <svg class="flex-shrink-0 mr-2 w-5 h-5 text-gray-500 dark:text-gray-400" fill="currentColor"
                            viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                            <path fill-rule="evenodd"
                                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z"
                                clip-rule="evenodd"></path>
                        </svg>
                        🧾 Les prédictions garantissent-elles les résultats ?
                    </h3>
                    <p class="text-gray-500 dark:text-gray-400">Non, aucun outil ne peut garantir à 100 % le résultat d’un match de football.
Nos analyses sont basées sur des données et des tendances, pas sur la chance.
FootPredict™ est conçu pour aider à comprendre et anticiper, pas pour parier à l’aveugle.</p>
                </div>
            </div>
        </div>
    </div>
</section>
<!-- FAQ -->
</template>