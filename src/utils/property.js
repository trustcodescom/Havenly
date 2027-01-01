export function propertySlug(property) {
  const suppliedSlug = typeof property.slug === 'string'
    ? property.slug
    : property.slug?.current
  if (suppliedSlug) return `${property.id}-${suppliedSlug}`

  const name = property.name
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
  return `${property.id}-${name}`
}

export function propertyPath(property) {
  return `/properties/${propertySlug(property)}`
}

export function propertyIdFromParam(value) {
  const match = String(value ?? '').match(/^(\d+)(?:-|$)/)
  return match ? Number(match[1]) : Number.NaN
}
