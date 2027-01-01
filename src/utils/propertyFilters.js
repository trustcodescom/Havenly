function cityLabel(value) {
  return value.split('-').map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(' ')
}

export function propertyLocationOptions(records) {
  const values = [...new Set(records.map((property) => property.city).filter(Boolean))]
  return values.map((value) => ({ value, label: cityLabel(value) })).sort((a, b) => a.label.localeCompare(b.label))
}

export function propertyTypeOptions(records) {
  const types = new Map()
  for (const property of records) {
    if (!property.type) continue
    const value = property.type.trim().toLowerCase().split(/\s+/)[0]
    if (!types.has(value)) types.set(value, property.type)
  }
  return [...types].map(([value, label]) => ({ value, label })).sort((a, b) => a.label.localeCompare(b.label))
}
