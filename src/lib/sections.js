export function resolveSections(names, map) {
  const missing = names.filter((n) => !map[n])
  if (missing.length > 0) {
    throw new Error(`Missing component for section: ${missing.join(', ')}`)
  }
  return names
}
