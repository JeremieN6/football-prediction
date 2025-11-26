<template>
  <div class="grid gap-6 lg:grid-cols-4 p-6">
    <div class="lg:col-span-2 xl:col-span-1">
      <label for="prediction-date" class="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
        Date des matchs
      </label>
      <input
        id="prediction-date"
        type="date"
        class="block w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-700 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 dark:focus:border-blue-500"
        :max="maxDate"
        v-model="isoDateModel"
      >
    </div>

    <div class="lg:col-span-1">
      <label for="prediction-federation" class="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
        Fédération
      </label>
      <select
        id="prediction-federation"
        class="block w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-700 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 dark:focus:border-blue-500"
        v-model="federationModel"
      >
        <option v-for="option in federations" :key="option.value" :value="option.value">
          {{ option.label }}
        </option>
      </select>
    </div>

    <div class="lg:col-span-1">
      <label for="prediction-cluster" class="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
        Pays / Compétition
      </label>
      <select
        id="prediction-cluster"
        class="block w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-700 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 disabled:cursor-not-allowed disabled:opacity-60 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 dark:focus:border-blue-500"
        :disabled="clusters.length === 0 || loading"
        v-model="clusterModel"
      >
        <option v-for="option in clusters" :key="option.value" :value="option.value">
          {{ option.label }}
        </option>
      </select>
    </div>

    <div class="lg:col-span-1">
      <label for="prediction-league" class="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
        Ligue / Phase
      </label>
      <select
        id="prediction-league"
        class="block w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-700 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 disabled:cursor-not-allowed disabled:opacity-60 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 dark:focus:border-blue-500"
        :disabled="competitions.length === 0 || loading"
        v-model="competitionModel"
      >
        <option v-for="option in competitions" :key="option.value" :value="option.value">
          {{ option.label }}
        </option>
      </select>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  isoDate: {
    type: String,
    required: true
  },
  federation: {
    type: String,
    required: true
  },
  federations: {
    type: Array,
    required: true
  },
  clusters: {
    type: Array,
    required: true
  },
  selectedCluster: {
    type: String,
    required: true
  },
  competitions: {
    type: Array,
    required: true
  },
  selectedCompetition: {
    type: String,
    required: true
  },
  loading: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits([
  'update:iso-date',
  'update:federation',
  'update:selected-cluster',
  'update:selected-competition'
])

const maxDate = computed(() => {
  // Prevent selection of a future date not handled by the API
  const today = new Date()
  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
})

const isoDateModel = computed({
  get: () => props.isoDate,
  set: (value) => emit('update:iso-date', value)
})

const federationModel = computed({
  get: () => props.federation,
  set: (value) => emit('update:federation', value)
})

const clusterModel = computed({
  get: () => props.selectedCluster,
  set: (value) => emit('update:selected-cluster', value)
})

const competitionModel = computed({
  get: () => props.selectedCompetition,
  set: (value) => emit('update:selected-competition', value)
})
</script>
