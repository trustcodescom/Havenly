import { readonly, ref } from 'vue'
import { properties as localProperties } from './properties.js'
import { fetchSanity, sanityConfigured } from '../services/sanity.js'
import { propertyQuery } from '../services/sanityQueries.js'

const currencyLocales = { NGN: 'en-NG', USD: 'en-US', GBP: 'en-GB' }

export function formatPropertyPrice({ price, currency, billingPeriod, priceLabel }) {
  if (!Number.isFinite(Number(price)) || !currency || !billingPeriod) return priceLabel || ''

  let formatted
  try {
    formatted = new Intl.NumberFormat(currencyLocales[currency] || 'en-NG', {
      style: 'currency',
      currency,
      maximumFractionDigits: 0,
    }).format(Number(price))
  } catch {
    return priceLabel || String(price)
  }

  const suffix = billingPeriod === 'year' ? '/year' : billingPeriod === 'month' ? '/month' : ''
  return `${formatted}${suffix}`
}

function normalizeProperty(property) {
  return { ...property, priceLabel: formatPropertyPrice(property) }
}

const propertyState = ref(localProperties)
let propertyRequest

export const propertyRecords = readonly(propertyState)

export function loadPropertyRecords() {
  if (!sanityConfigured) return Promise.resolve(propertyState.value)
  if (propertyRequest) return propertyRequest

  propertyRequest = fetchSanity(propertyQuery)
    .then((publishedProperties) => {
      if (Array.isArray(publishedProperties) && publishedProperties.length > 0) {
        propertyState.value = publishedProperties.map(normalizeProperty)
      }
      return propertyState.value
    })
    .catch((error) => {
      console.error('[Havenly] Sanity property fetch failed; using local property data.', error)
      return propertyState.value
    })

  return propertyRequest
}
