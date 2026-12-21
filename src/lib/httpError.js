export function httpError(status, message) {
  const err = new Error(message)
  err.status = status
  return err
}

export function publicErrorMessage(err, fallback = 'Request failed') {
  const status = err?.status ?? 500
  if (status === 500) return 'Internal server error'
  return err?.message ?? fallback
}