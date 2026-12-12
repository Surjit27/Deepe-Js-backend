const KEY_RE = /^[a-z][a-z0-9_.]{1,63}$/

export function normalizeFeatureFlagKey(raw) {
  return String(raw ?? '')
    .trim()
    .toLowerCase()
}

export function assertValidFeatureFlagKey(key) {
  const normalized = normalizeFeatureFlagKey(key)
  if (!KEY_RE.test(normalized)) {
    const err = new Error('Flag key must be lowercase letters, numbers, dots, or underscores')
    err.status = 400
    throw err
  }
  return normalized
}