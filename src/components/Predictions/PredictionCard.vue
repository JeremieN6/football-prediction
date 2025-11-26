<template>
  <article class="flex flex-col rounded-lg border border-gray-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg dark:border-gray-700 dark:bg-gray-800">
    <div class="flex flex-col gap-6 p-6">
      <header class="flex flex-col gap-2">
        <p class="text-xs font-semibold uppercase tracking-wide text-blue-600 dark:text-blue-300">
          {{ clusterLabel }} • {{ competitionLabel }}
        </p>
        <h3 class="text-2xl font-bold text-gray-900 dark:text-white">
          {{ homeTeam }} <span class="text-sm font-normal text-gray-500 dark:text-gray-400">vs</span> {{ awayTeam }}
        </h3>
        <p v-if="kickoffLabel" class="text-sm text-gray-500 dark:text-gray-400">
          Coup d'envoi : {{ kickoffLabel }}
        </p>
      </header>

      <div class="rounded-lg border border-blue-100 bg-blue-50 p-4 dark:border-blue-900/40 dark:bg-blue-900/30">
        <p class="text-xs font-semibold uppercase tracking-wide text-blue-900 dark:text-blue-600">
          Résultat de prédiction
        </p>
        <div class="mt-3 space-y-2 text-sm text-gray-900 dark:text-gray-100">
          <p>
            La prédiction était :
            <span class="font-semibold">{{ predictionSummaryLabel }}</span>
          </p>
          <p>
            Le résultat est :
            <span class="font-semibold">{{ matchResultLabel }}</span>
          </p>
        </div>
        <p
          v-if="predictionBadge.label"
          :class="predictionBadgeClasses"
        >
          {{ predictionBadge.label }}
        </p>
        <p v-if="confidenceLabel" class="mt-3 inline-flex items-center gap-1 rounded-full bg-white/70 px-3 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-800/60 dark:text-blue-100">
          {{ confidenceLabel }}
        </p>
      </div>

      <section class="grid gap-3 md:grid-cols-3">
        <div
          v-for="probability in probabilityGroups.primary"
          :key="probability.id"
          class="rounded-lg border border-gray-200 bg-white p-4 text-center dark:border-gray-700 dark:bg-gray-800"
        >
          <p class="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
            {{ probability.label }}
          </p>
          <p class="mt-2 text-2xl font-bold text-gray-900 dark:text-white">
            {{ probability.value ?? '–' }}
          </p>
          <p v-if="probability.context" class="text-xs text-gray-400 dark:text-gray-500">
            {{ probability.context }}
          </p>
        </div>
      </section>

      <section v-if="probabilityGroups.combos.length" class="grid gap-3 md:grid-cols-3">
        <div
          v-for="probability in probabilityGroups.combos"
          :key="probability.id"
          class="rounded-lg border border-dashed border-gray-200 bg-gray-50 p-4 text-center dark:border-gray-700 dark:bg-gray-800/40"
        >
          <p class="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
            {{ probability.label }}
          </p>
          <p class="mt-2 text-2xl font-bold text-gray-900 dark:text-gray-800">
            {{ probability.value ?? '–' }}
          </p>
          <p v-if="probability.context" class="text-xs text-gray-400 dark:text-gray-500">
            {{ probability.context }}
          </p>
        </div>
      </section>

      <footer v-if="hasMetadata" class="flex flex-wrap items-center gap-3 text-xs text-gray-400 dark:text-gray-500">
        <span v-if="props.prediction?.market">Marché : {{ props.prediction.market }}</span>
        <span v-if="props.prediction?.federation">Fédération : {{ props.prediction.federation }}</span>
        <span v-if="props.prediction?.odds?.provider">Source cotes : {{ props.prediction.odds.provider }}</span>
      </footer>
    </div>
  </article>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  prediction: {
    type: Object,
    required: true
  }
})

const homeTeam = computed(() => props.prediction?.home_team ?? props.prediction?.homeTeam ?? props.prediction?.teams?.home ?? 'Équipe domicile')
const awayTeam = computed(() => props.prediction?.away_team ?? props.prediction?.awayTeam ?? props.prediction?.teams?.away ?? 'Équipe extérieure')

const clusterLabel = computed(() => props.prediction?.competition_cluster ?? props.prediction?.country ?? props.prediction?.federation ?? 'Compétition')
const competitionLabel = computed(() => props.prediction?.competition_name ?? props.prediction?.league ?? props.prediction?.competition ?? 'À préciser')

const getProp = (object, key) => {
  if (!object) {
    return undefined
  }

  if (Object.prototype.hasOwnProperty.call(object, key)) {
    return object[key]
  }

  if (typeof key === 'string') {
    const normalized = key.toLowerCase()
    const matchedKey = Object.keys(object).find((candidate) => String(candidate).toLowerCase() === normalized)
    if (matchedKey && Object.prototype.hasOwnProperty.call(object, matchedKey)) {
      return object[matchedKey]
    }
  }

  return undefined
}

const toPercentLabel = (value) => {
  if (value === undefined || value === null) {
    return null
  }
  const numeric = Number(value)
  if (Number.isNaN(numeric)) {
    return null
  }
  const normalized = numeric > 1 ? numeric : numeric * 100
  return `${Math.round(normalized)} %`
}

const pickValue = (candidatePaths) => {
  for (const path of candidatePaths) {
    let current = props.prediction
    let found = true
    for (const key of path) {
      if (!current) {
        found = false
        break
      }

      const value = getProp(current, key)

      if (value === undefined) {
        found = false
        break
      }

      current = value
    }
    if (found && current !== undefined && current !== null) {
      return current
    }
  }
  return undefined
}

const rawPrediction = computed(() => props.prediction?.prediction ?? props.prediction?.predicted_outcome ?? props.prediction?.advice ?? null)
const kickoffLabel = computed(() => {
  const dateValue = props.prediction?.match_start ?? props.prediction?.start_date ?? props.prediction?.fixture_date ?? props.prediction?.iso_date
  const timeValue = props.prediction?.start_time ?? props.prediction?.match_time ?? null

  if (!dateValue) {
    return null
  }

  const candidateIso = timeValue ? `${dateValue}T${timeValue}` : dateValue
  const parsedDate = Number.isNaN(Date.parse(candidateIso)) ? Date.parse(`${dateValue}T12:00:00`) : Date.parse(candidateIso)

  if (Number.isNaN(parsedDate)) {
    return null
  }

  return new Intl.DateTimeFormat('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    hour: timeValue ? '2-digit' : undefined,
    minute: timeValue ? '2-digit' : undefined
  }).format(new Date(parsedDate))
})

const probabilityGroups = computed(() => {
  const buildEntry = ({ id, label, paths, context, type = 'primary', alwaysDisplay = false }) => {
    const raw = pickValue(paths)
    const percentLabel = toPercentLabel(raw)

    if (percentLabel === null) {
      if (!alwaysDisplay) {
        return null
      }

      return {
        id,
        label,
        value: '–',
        rawValue: null,
        context: context ?? null,
        type
      }
    }

    const numeric = Number(raw)
    const normalizedRaw = Number.isNaN(numeric) ? null : numeric > 1 ? numeric : numeric * 100

    return {
      id,
      label,
      value: percentLabel,
      rawValue: normalizedRaw,
      context: context ?? null,
      type
    }
  }

  const primary = [
    buildEntry({
      id: 'home',
      label: `${homeTeam.value} gagne`,
      paths: [
        ['probabilities', 'home_win'],
        ['probabilities', 'home'],
        ['probabilities', '1'],
        ['probabilities', 'homeTeam'],
        ['probability_home_win'],
        ['probability_home'],
        ['probability1']
      ],
      alwaysDisplay: true
    }),
    buildEntry({
      id: 'draw',
      label: 'Match nul',
      paths: [
        ['probabilities', 'draw'],
        ['probabilities', 'tie'],
        ['probabilities', 'x'],
        ['probabilities', 'X'],
        ['probability_draw'],
        ['probabilityX']
      ],
      alwaysDisplay: true
    }),
    buildEntry({
      id: 'away',
      label: `${awayTeam.value} gagne`,
      paths: [
        ['probabilities', 'away_win'],
        ['probabilities', 'away'],
        ['probabilities', '2'],
        ['probabilities', 'awayTeam'],
        ['probability_away_win'],
        ['probability_away'],
        ['probability2']
      ],
      alwaysDisplay: true
    })
  ].filter(Boolean)

  const comboCandidates = [
    {
      id: '1X',
      label: 'Double chance 1X',
      context: 'Victoire domicile ou nul',
      paths: [
        ['probabilities', '1X'],
        ['probabilities', '1x'],
        ['probabilities', 'home_or_draw'],
        ['probabilities', 'homeDraw']
      ]
    },
    {
      id: '12',
      label: 'Double chance 12',
      context: 'Victoire pour l’une des deux équipes',
      paths: [
        ['probabilities', '12'],
        ['probabilities', 'win_or_win'],
        ['probabilities', 'no_draw']
      ]
    },
    {
      id: 'X2',
      label: 'Double chance X2',
      context: 'Match nul ou victoire extérieure',
      paths: [
        ['probabilities', 'X2'],
        ['probabilities', 'x2'],
        ['probabilities', 'draw_or_away'],
        ['probabilities', 'drawAway']
      ]
    },
    {
      id: 'btts_yes',
      label: 'Les deux équipes marquent',
      context: 'BTTS Oui',
      paths: [
        ['probabilities', 'btts_yes'],
        ['probabilities', 'both_to_score_yes'],
        ['probabilities', 'bttsYes']
      ]
    },
    {
      id: 'btts_no',
      label: 'Une seule équipe marque',
      context: 'BTTS Non',
      paths: [
        ['probabilities', 'btts_no'],
        ['probabilities', 'both_to_score_no'],
        ['probabilities', 'bttsNo']
      ]
    },
    {
      id: 'over_2_5',
      label: 'Plus de 2.5 buts',
      context: 'Total buts supérieur',
      paths: [
        ['probabilities', 'over_2_5'],
        ['probabilities', 'over25'],
        ['probabilities', 'over2_5']
      ]
    },
    {
      id: 'under_2_5',
      label: 'Moins de 2.5 buts',
      context: 'Total buts inférieur',
      paths: [
        ['probabilities', 'under_2_5'],
        ['probabilities', 'under25'],
        ['probabilities', 'under2_5']
      ]
    }
  ]

  const combos = comboCandidates
    .map((candidate) => buildEntry({ ...candidate, type: 'secondary' }))
    .filter(Boolean)

  return {
    primary,
    combos
  }
})

const confidenceLabel = computed(() => {
  const rawValues = probabilityGroups.value.primary
    .map((entry) => entry.rawValue)
    .filter((value) => value !== null && !Number.isNaN(value))

  if (!rawValues.length) {
    return null
  }

  const highest = Math.max(...rawValues)
  return `Confiance estimée : ${Math.round(highest)}%`
})

const outcomeLabel = computed(() => {
  if (!rawPrediction.value) {
    return 'Prédiction indisponible'
  }

  const value = String(rawPrediction.value).toLowerCase()
  if (value.includes('home') || value === '1') {
    return `${homeTeam.value} favori`
  }
  if (value.includes('away') || value === '2') {
    return `${awayTeam.value} favori`
  }
  if (value.includes('draw') || value === 'x') {
    return 'Match nul probable'
  }

  return String(rawPrediction.value)
})

const predictionSummaryLabel = computed(() => {
  if (outcomeLabel.value && outcomeLabel.value !== 'Prédiction indisponible') {
    return outcomeLabel.value
  }
  if (rawPrediction.value) {
    return String(rawPrediction.value)
  }
  return 'Non disponible'
})

const predictionStatus = computed(() => {
  const candidates = [
    props.prediction?.detail?.prediction_per_market?.classic?.status,
    props.prediction?.detailStatus,
    props.prediction?.detail?.status,
    props.prediction?.status
  ]
  const found = candidates.find((status) => Boolean(status))
  return found ? String(found).toLowerCase() : null
})

const predictionWasCorrect = computed(() => {
  if (!predictionStatus.value) {
    return null
  }
  if (['won', 'correct', 'success'].includes(predictionStatus.value)) {
    return true
  }
  if (['lost', 'incorrect', 'failed'].includes(predictionStatus.value)) {
    return false
  }
  return null
})

const matchResultRaw = computed(() => {
  const candidates = [
    props.prediction?.detail?.result,
    props.prediction?.result,
    props.prediction?.final_result,
    props.prediction?.final_score,
    props.prediction?.score
  ]
  return candidates.find((value) => Boolean(value)) ?? null
})

const matchResultLabel = computed(() => {
  const value = matchResultRaw.value
  if (!value) {
    if (predictionStatus.value === 'pending' || predictionStatus.value === 'open') {
      return 'Match non disputé'
    }
    return 'Non communiqué'
  }

  if (typeof value === 'object') {
    const home = getProp(value, 'home') ?? getProp(value, 'home_team') ?? null
    const away = getProp(value, 'away') ?? getProp(value, 'away_team') ?? null
    if (home !== null && away !== null) {
      return `${home} - ${away}`
    }
  }

  return String(value)
})

const predictionBadge = computed(() => {
  if (predictionWasCorrect.value === true) {
    return { tone: 'success', label: 'La prédiction a été bonne' }
  }
  if (predictionWasCorrect.value === false) {
    return { tone: 'error', label: 'La prédiction a été mauvaise' }
  }

  if (predictionStatus.value === 'pending' || predictionStatus.value === 'open') {
    return { tone: 'neutral', label: 'Match en attente de résultat' }
  }

  return { tone: 'neutral', label: null }
})

const predictionBadgeClasses = computed(() => {
  if (!predictionBadge.value.label) {
    return ''
  }

  const base = 'mt-4 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold'

  if (predictionBadge.value.tone === 'success') {
    return `${base} border-green-200 bg-green-100 text-green-700 dark:border-green-600/40 dark:bg-green-500/20 dark:text-green-100`
  }
  if (predictionBadge.value.tone === 'error') {
    return `${base} border-red-200 bg-red-100 text-red-700 dark:border-red-600/40 dark:bg-red-500/20 dark:text-red-100`
  }

  return `${base} border-gray-200 bg-white/70 text-gray-600 dark:border-gray-700/40 dark:bg-gray-700/40 dark:text-gray-200`
})

const hasMetadata = computed(() => Boolean(props.prediction?.market || props.prediction?.federation || props.prediction?.odds?.provider))
</script>
