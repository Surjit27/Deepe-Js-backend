export function requestLogFields(req) {
  return {
    method: req.method,
    path: req.originalUrl ?? req.url,
    ip: req.ip,
  }
}