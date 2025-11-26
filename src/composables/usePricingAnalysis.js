import { computed } from 'vue'

const formatCurrency = (value, currency = 'EUR') => {
  if (value === null || value === undefined || Number.isNaN(Number(value))) {
    return 'N/A'
  }

  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0
  }).format(Number(value))
}

export const usePricingAnalysis = (priceDataRef) => {
  const analysis = computed(() => {
    const data = priceDataRef?.value
    if (!data || !Array.isArray(data?.prices) || data.prices.length === 0) {
      return {
        recommendation: 'Recherchez un vol pour obtenir une recommandation.',
        metrics: {
          averagePrice: 'N/A',
          savingsPotential: 'N/A'
        },
        bestWindow: 'Non calculée',
        currency: data?.currency ?? 'EUR',
        prices: []
      }
    }

    const prices = data.prices.map((entry) => Number(entry.price || 0)).filter((value) => !Number.isNaN(value))
    const currency = data.currency ?? 'EUR'

    if (!prices.length) {
      return {
        recommendation: 'Recherchez un vol pour obtenir une recommandation.',
        metrics: {
          averagePrice: 'N/A',
          savingsPotential: 'N/A'
        },
        bestWindow: 'Non calculée',
        currency,
        prices: []
      }
    }

    const average = prices.reduce((total, price) => total + price, 0) / prices.length
    const bestPrice = Math.min(...prices)
    const potentialSavings = average - bestPrice

    return {
      recommendation: potentialSavings > 50 ? 'Achetez rapidement, les prix sont attractifs.' : 'Vous pouvez encore surveiller un peu.',
      context: 'Cette analyse simplifiée se base sur les prix collectés pendant cette session.',
      metrics: {
        averagePrice: formatCurrency(average, currency),
        savingsPotential: formatCurrency(potentialSavings, currency)
      },
      bestWindow: data.bestWindow ?? 'Prochaines 48 heures',
      currency,
      prices: data.prices
    }
  })

  return {
    analysis
  }
}
