export const DEFAULT_LIMIT = 20
export const MAX_LIMIT = 200

export function clampLimit(raw, { def = DEFAULT_LIMIT, max = MAX_LIMIT } = {}) {
  const n = Number(raw)
  if (!Number.isFinite(n)) return def
  return Math.min(Math.max(Math.trunc(n), 1), max)
}

export function clampOffset(raw) {
  const n = Number(raw)
  if (!Number.isFinite(n)) return 0
  return Math.max(Math.trunc(n), 0)
}