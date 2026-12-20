export function maskSendGridKey(apiKey) {
  if (!apiKey || !apiKey.startsWith('SG.')) return null
  const tail = apiKey.slice(-4)
  return `SG.${'•'.repeat(12)}${tail}`
}

export function maskGenericApiKey(apiKey, { visiblePrefix = 0 } = {}) {
  if (!apiKey) return null
  const trimmed = String(apiKey).trim()
  if (trimmed.length <= 8) return '•'.repeat(trimmed.length)
  const prefix =
    visiblePrefix > 0 && trimmed.length > visiblePrefix + 4
      ? `${trimmed.slice(0, visiblePrefix)}…`
      : ''
  return `${prefix}${'•'.repeat(Math.min(12, trimmed.length - 4))}${trimmed.slice(-4)}`
}