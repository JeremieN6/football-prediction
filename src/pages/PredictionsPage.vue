<template>
  <div class="min-h-screen bg-white dark:bg-gray-900">
    <LP_Header />

    <main class="bg-gray-50 py-12 dark:bg-gray-900">
      <div class="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-3xl text-center">
          <span class="inline-flex items-center justify-center rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-800 dark:bg-blue-900 dark:text-blue-200">
            Football Prediction
          </span>
          <h1 class="mt-4 text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
            Prédictions de matchs de football
          </h1>
          <p class="mt-4 text-base text-gray-500 dark:text-gray-400 sm:text-lg">
            Consultez les prédictions officielles, filtrez par fédération et compétition,
            puis découvrez les probabilités de victoire, de match nul ou de succès extérieur.
          </p>
          <p v-if="lastUpdatedLabel" class="mt-3 text-sm text-gray-400 dark:text-gray-500">
            Dernière mise à jour : {{ lastUpdatedLabel }}
          </p>
          <p v-if="isUsingMockData" class="mt-2 text-xs font-medium text-amber-600 dark:text-amber-300">
            Mode démonstration activé — données issues d'un jeu de tests local pour préserver le quota RapidAPI.
          </p>
        </div>

        <FwbCard class="mt-12">
          <template #header>
            <div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <p class="text-lg font-semibold text-gray-900 dark:text-white">Paramètres de consultation</p>
              <p class="text-sm text-gray-500 dark:text-gray-400">
                Prédictions du <span class="font-medium text-gray-900 dark:text-white">{{ isoDate }}</span>
                — Fédération <span class="font-medium text-gray-900 dark:text-white">{{ federation }}</span>
              </p>
            </div>
          </template>

          <PredictionFilters
            v-model:iso-date="isoDate"
            v-model:federation="federation"
            v-model:selected-cluster="selectedCluster"
            v-model:selected-competition="selectedCompetition"
            :federations="federationOptions"
            :clusters="clusterOptions"
            :competitions="competitionOptions"
            :loading="isLoading"
          />
        </FwbCard>

        <div class="mt-12 space-y-8">
          <div v-if="errorMessage" class="rounded-lg border border-red-200 bg-red-50 p-6 text-sm text-red-700 dark:border-red-900/40 dark:bg-red-900/30 dark:text-red-200">
            <p class="text-base font-semibold text-red-600 dark:text-red-800">Impossible de récupérer les prédictions</p>
            <p class="mt-2 text-red-600 dark:text-red-800">{{ errorMessage }}</p>
            <button class="focus:outline-none text-white bg-red-700 hover:bg-red-800 focus:ring-4 focus:ring-red-300 font-medium rounded-lg text-sm px-5 py-2.5 mt-2 mb-2 dark:bg-red-600 dark:hover:bg-red-700 dark:focus:ring-red-900" color="red" pill size="sm" @click="retryFetch">
              Réessayer
            </button>
          </div>

          <div v-else>
            <div v-if="isLoading" class="space-y-6">
              <div class="flex items-center justify-center gap-3 text-sm text-gray-500 dark:text-gray-400">
                <FwbSpinner color="blue" />
                <span>Chargement des prédictions…</span>
              </div>
              <div class="grid gap-6 md:grid-cols-2">
                <PredictionSkeleton v-for="index in 4" :key="index" />
              </div>
            </div>

            <div v-else-if="filteredPredictions.length === 0" class="rounded-lg border border-gray-200 bg-white p-10 text-center text-sm text-gray-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400">
              <h2 class="mb-2 text-2xl font-semibold text-gray-900 dark:text-white">
                Aucune prédiction trouvée pour ces critères.
              </h2>
              <p>
                Sélectionnez une autre date, fédération ou compétition pour explorer d'autres affiches disponibles.
              </p>
            </div>

            <div v-else class="grid gap-6 lg:grid-cols-2">
              <PredictionCard
                v-for="prediction in filteredPredictions"
                :key="prediction.id ?? `${prediction.home_team}-${prediction.away_team}-${prediction.iso_date}`"
                :prediction="prediction"
              />
            </div>
          </div>
        </div>
      </div>
    </main>

    <LP_Footer />
  </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { FwbCard, FwbSpinner } from 'flowbite-vue'
import LP_Header from '../components/Landing/LP_Header.vue'
import LP_Footer from '../components/Landing/LP_Footer.vue'
import PredictionCard from '../components/Predictions/PredictionCard.vue'
import PredictionFilters from '../components/Predictions/PredictionFilters.vue'
import PredictionSkeleton from '../components/Predictions/PredictionSkeleton.vue'

const todaysIsoDate = () => {
  const today = new Date()
  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

const apiKey = import.meta.env.VITE_RAPIDAPI_KEY
const envMockFlag = String(import.meta.env.VITE_USE_PREDICTION_MOCKS ?? '').toLowerCase() === 'true'
const useMockData = ref(envMockFlag)
const isUsingMockData = computed(() => useMockData.value)

let mockListPayload = null
let mockDetailsPayload = null

const federationOptions = [
  { value: 'UEFA', label: 'UEFA (Europe)' },
  { value: 'CAF', label: 'CAF (Afrique)' },
  { value: 'OFC', label: 'OFC (Océanie)' },
  { value: 'CONMEBOL', label: 'CONMEBOL (Amérique du Sud)' },
  { value: 'CONCACAF', label: 'CONCACAF (Amérique du Nord & Centrale)' },
  { value: 'AFC', label: 'AFC (Asie)' }
]

let activeController = null

const isoDate = ref(todaysIsoDate())
const federation = ref('UEFA')
const selectedCluster = ref('all')
const selectedCompetition = ref('all')
const predictions = ref([])
const isLoading = ref(false)
const errorMessage = ref('')
const lastUpdated = ref(null)

const detailCache = new Map()
let lastFetchToken = null

const normalize = (value) => (value ? String(value).toLowerCase() : '')

const cloneData = (value) => {
  if (value === undefined || value === null) {
    return value ?? null
  }

  try {
    return JSON.parse(JSON.stringify(value))
  } catch (error) {
    console.error('cloneData', error)
    return value
  }
}

const parsePredictionList = (payload) => {
  if (Array.isArray(payload)) {
    return payload
  }
  if (Array.isArray(payload?.data?.predictions)) {
    return payload.data.predictions
  }
  if (Array.isArray(payload?.data)) {
    return payload.data
  }
  if (Array.isArray(payload?.predictions)) {
    return payload.predictions
  }
  if (Array.isArray(payload?.response)) {
    return payload.response
  }
  return []
}

const loadMockListPayload = async () => {
  if (!mockListPayload) {
    const module = await import('../assets/mocks/predictions_list.json')
    mockListPayload = module.default
  }
  return cloneData(mockListPayload)
}

const loadMockDetailsPayload = async () => {
  if (!mockDetailsPayload) {
    const module = await import('../assets/mocks/prediction_details.json')
    mockDetailsPayload = module.default
  }
  return mockDetailsPayload
}

const sortedPredictions = (items) => {
  const getTimestamp = (item) => {
    const dateValue = item?.match_start ?? item?.start_date ?? item?.fixture_date ?? item?.iso_date
    const timeValue = item?.start_time ?? item?.match_time ?? null
    if (!dateValue) {
      return Number.MAX_SAFE_INTEGER
    }
    const candidateIso = timeValue ? `${dateValue}T${timeValue}` : `${dateValue}T12:00:00`
    const parsed = Date.parse(candidateIso)
    return Number.isNaN(parsed) ? Number.MAX_SAFE_INTEGER : parsed
  }

  return [...items].sort((a, b) => getTimestamp(a) - getTimestamp(b))
}

const hydratePredictions = async (list, token) => {
  const sortedList = sortedPredictions(list)
  predictions.value = sortedList
  lastUpdated.value = new Date().toISOString()

  const enriched = await enrichPredictionsWithDetails(sortedList, token)

  if (enriched && lastFetchToken === token) {
    predictions.value = sortedPredictions(enriched)
  }
}

const tryHydrateWithMocks = async (token) => {
  try {
    const payload = await loadMockListPayload()
    const list = parsePredictionList(payload)
    await hydratePredictions(list, token)
    return true
  } catch (error) {
    console.error('tryHydrateWithMocks', error)
    return false
  }
}

const clusterOptions = computed(() => {
  const uniqueClusters = new Set(
    predictions.value
      .map((item) => item?.competition_cluster ?? item?.country)
      .filter((value) => Boolean(value))
  )

  const options = Array.from(uniqueClusters)
    .sort((a, b) => a.localeCompare(b, 'fr'))
    .map((value) => ({ value, label: value }))

  return options.length > 0 ? [{ value: 'all', label: 'Tous les pays' }, ...options] : []
})

const competitionOptions = computed(() => {
  const pool = predictions.value.filter((item) => {
    if (selectedCluster.value === 'all') {
      return true
    }
    const cluster = item?.competition_cluster ?? item?.country
    return cluster && normalize(cluster) === normalize(selectedCluster.value)
  })

  const uniqueCompetitions = new Set(pool.map((item) => item?.competition_name ?? item?.league).filter(Boolean))

  const options = Array.from(uniqueCompetitions)
    .sort((a, b) => a.localeCompare(b, 'fr'))
    .map((value) => ({ value, label: value }))

  return options.length > 0 ? [{ value: 'all', label: 'Toutes les compétitions' }, ...options] : []
})

const filteredPredictions = computed(() => {
  return predictions.value.filter((item) => {
    const cluster = item?.competition_cluster ?? item?.country
    const competition = item?.competition_name ?? item?.league

    const clusterMatches = selectedCluster.value === 'all' || (cluster && normalize(cluster) === normalize(selectedCluster.value))
    const competitionMatches = selectedCompetition.value === 'all' || (competition && normalize(competition) === normalize(selectedCompetition.value))

    return clusterMatches && competitionMatches
  })
})

const lastUpdatedLabel = computed(() => {
  if (!lastUpdated.value) {
    return null
  }

  return new Intl.DateTimeFormat('fr-FR', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  }).format(new Date(lastUpdated.value))
})

const ensureSelectedClusterIsValid = () => {
  if (clusterOptions.value.length === 0) {
    selectedCluster.value = 'all'
    return
  }

  const exists = clusterOptions.value.some((option) => option.value === selectedCluster.value)
  if (!exists) {
    selectedCluster.value = 'all'
  }
}

const ensureSelectedCompetitionIsValid = () => {
  if (competitionOptions.value.length === 0) {
    selectedCompetition.value = 'all'
    return
  }

  const exists = competitionOptions.value.some((option) => option.value === selectedCompetition.value)
  if (!exists) {
    selectedCompetition.value = 'all'
  }
}

watch(predictions, () => {
  ensureSelectedClusterIsValid()
  ensureSelectedCompetitionIsValid()
})

watch(selectedCluster, () => {
  selectedCompetition.value = 'all'
  ensureSelectedCompetitionIsValid()
})

const extractPredictionId = (item) => {
  return (
    item?.id ??
    item?.prediction_id ??
    item?.predictionId ??
    item?.fixture_id ??
    item?.fixtureId ??
    item?.match_id ??
    item?.matchId ??
    null
  )
}

const fetchPredictionDetail = async (predictionId) => {
  if (!predictionId) {
    return null
  }

  if (detailCache.has(predictionId)) {
    return detailCache.get(predictionId)
  }

  if (useMockData.value) {
    try {
      const details = await loadMockDetailsPayload()
      const detail = details?.[String(predictionId)] ?? details?.[predictionId] ?? null
      const clonedDetail = detail ? cloneData(detail) : null
      detailCache.set(predictionId, clonedDetail)
      return clonedDetail
    } catch (error) {
      console.error('fetchPredictionDetail (mock)', predictionId, error)
      detailCache.set(predictionId, null)
      return null
    }
  }

  if (!apiKey) {
    detailCache.set(predictionId, null)
    return null
  }

  try {
    const endpoint = new URL(`https://football-prediction-api.p.rapidapi.com/api/v2/predictions/${predictionId}`)
    endpoint.searchParams.set('market', 'classic')

    const response = await fetch(endpoint.toString(), {
      method: 'GET',
      headers: {
        'X-RapidAPI-Key': apiKey,
        'X-RapidAPI-Host': 'football-prediction-api.p.rapidapi.com'
      }
    })

    if (!response.ok) {
      throw new Error(`Détail indisponible (${response.status})`)
    }

    const payload = await response.json()
    const detail = Array.isArray(payload?.data)
      ? payload.data[0]
      : payload?.data ?? payload

    detailCache.set(predictionId, detail ?? null)
    return detail ?? null
  } catch (error) {
    console.error('fetchPredictionDetail', predictionId, error)
    detailCache.set(predictionId, null)
    return null
  }
}

const normalizeProbabilities = (probabilities) => {
  if (!probabilities || typeof probabilities !== 'object') {
    return null
  }

  const entries = Object.entries(probabilities)
  if (!entries.length) {
    return null
  }

  const normalized = {}

  for (const [key, value] of entries) {
    normalized[key] = value
    const lowerKey = String(key).toLowerCase()

    if (lowerKey === '1' || lowerKey === 'home' || lowerKey === 'home_win' || lowerKey === 'hometeam') {
      normalized.home_win = value
      normalized.home = value
      normalized['1'] = value
    } else if (lowerKey === '2' || lowerKey === 'away' || lowerKey === 'away_win' || lowerKey === 'awayteam') {
      normalized.away_win = value
      normalized.away = value
      normalized['2'] = value
    } else if (lowerKey === 'x' || lowerKey === 'draw' || lowerKey === 'tie') {
      normalized.draw = value
      normalized.tie = value
      normalized['X'] = value
    } else if (lowerKey === '1x') {
      normalized['1X'] = value
    } else if (lowerKey === 'x2') {
      normalized['X2'] = value
    } else if (lowerKey === '12') {
      normalized['12'] = value
    } else if (lowerKey === 'btts_yes' || lowerKey === 'both_to_score_yes') {
      normalized.btts_yes = value
    } else if (lowerKey === 'btts_no' || lowerKey === 'both_to_score_no') {
      normalized.btts_no = value
    } else if (lowerKey === 'over_2_5' || lowerKey === 'over25' || lowerKey === 'over2_5') {
      normalized.over_2_5 = value
    } else if (lowerKey === 'under_2_5' || lowerKey === 'under25' || lowerKey === 'under2_5') {
      normalized.under_2_5 = value
    }
  }

  return normalized
}

const mergePredictionWithDetail = (prediction, detail) => {
  if (!detail) {
    return { ...prediction, detail: null }
  }

  const classicMarket = detail?.prediction_per_market?.classic ?? {}
  const detailProbabilities = normalizeProbabilities(
    detail?.probabilities ?? classicMarket?.probabilities ?? prediction?.probabilities ?? null
  )
  const detailPrediction = classicMarket?.prediction ?? detail?.prediction ?? prediction?.prediction ?? prediction?.predicted_outcome ?? prediction?.advice
  const detailOdds = classicMarket?.odds ?? detail?.odds ?? prediction?.odds ?? null
  const detailScore = detail?.predicted_score ?? classicMarket?.predicted_score ?? detail?.result ?? prediction?.predicted_score ?? prediction?.exact_score ?? null

  return {
    ...prediction,
    detail,
    prediction: detailPrediction,
    odds: detailOdds,
    probabilities: detailProbabilities,
    predicted_score: detailScore,
    market: classicMarket?.market ?? prediction?.market ?? 'classic',
    result: detail?.result ?? prediction?.result,
    detailStatus: detail?.status ?? prediction?.status
  }
}

const enrichPredictionsWithDetails = async (items, token) => {
  const enriched = []

  for (const item of items) {
    if (lastFetchToken !== token) {
      return null
    }

    const predictionId = extractPredictionId(item)

    if (!predictionId) {
      enriched.push(item)
      continue
    }

    const detail = await fetchPredictionDetail(predictionId)

    if (lastFetchToken !== token) {
      return null
    }

    enriched.push(mergePredictionWithDetail({ ...item, id: predictionId }, detail))
  }

  return enriched
}

const fetchPredictions = async () => {
  if (activeController) {
    activeController.abort()
  }

  detailCache.clear()

  const fetchToken = Symbol('predictionsFetch')
  lastFetchToken = fetchToken

  isLoading.value = true
  errorMessage.value = ''

  if (useMockData.value) {
    try {
      const success = await tryHydrateWithMocks(fetchToken)
      if (!success) {
        errorMessage.value = 'Impossible de charger les données de démonstration locales.'
        predictions.value = []
        lastUpdated.value = null
      }
    } finally {
      isLoading.value = false
      activeController = null
    }
    return
  }

  if (!apiKey) {
    errorMessage.value = 'Aucune clé RapidAPI détectée. Ajoutez VITE_RAPIDAPI_KEY à votre fichier .env.'
    predictions.value = []
    lastUpdated.value = null
    isLoading.value = false
    activeController = null
    return
  }

  const controller = new AbortController()
  activeController = controller

  try {
    const endpoint = new URL('https://football-prediction-api.p.rapidapi.com/api/v2/predictions')
    endpoint.searchParams.set('market', 'classic')
    endpoint.searchParams.set('iso_date', isoDate.value)
    endpoint.searchParams.set('federation', federation.value)

    const response = await fetch(endpoint.toString(), {
      method: 'GET',
      headers: {
        'X-RapidAPI-Key': apiKey,
        'X-RapidAPI-Host': 'football-prediction-api.p.rapidapi.com'
      },
      signal: controller.signal
    })

    if (!response.ok) {
      const payload = await response.json().catch(() => ({}))
      const message = payload?.message ?? payload?.error ?? `Erreur API (${response.status})`
      throw new Error(message)
    }

    const payload = await response.json()
    const list = parsePredictionList(payload)

    await hydratePredictions(list, fetchToken)
  } catch (error) {
    if (error.name === 'AbortError') {
      return
    }

    const message = error?.message ?? 'Une erreur inattendue est survenue.'
    const quotaReached = /quota/i.test(message)

    if (quotaReached) {
      console.warn('[Predictions] Quota RapidAPI atteint, bascule en mode mock. Message :', message)
      useMockData.value = true
      const fallbackLoaded = await tryHydrateWithMocks(fetchToken)
      if (fallbackLoaded) {
        errorMessage.value = ''
        return
      }

      useMockData.value = envMockFlag
    }

    errorMessage.value = message
    predictions.value = []
    lastUpdated.value = null
  } finally {
    if (activeController === controller) {
      isLoading.value = false
      activeController = null
    }
  }
}

const retryFetch = () => {
  fetchPredictions()
}

watch(
  [isoDate, federation],
  () => {
    selectedCluster.value = 'all'
    selectedCompetition.value = 'all'
    fetchPredictions()
  },
  { immediate: true }
)
</script>
