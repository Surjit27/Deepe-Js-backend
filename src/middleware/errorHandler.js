export function notFoundHandler(_req, res) {
  res.status(404).json({ error: 'Not found' })
}

import { publicErrorMessage } from '../lib/httpError.js'
import { requestLogFields } from '../lib/requestLogFields.js'

export function errorHandler(err, req, res, _next) {
  console.error({ ...requestLogFields(req), err })
  const status = err.status ?? 500
  res.status(status).json({
    error: publicErrorMessage(err),
    ...(process.env.NODE_ENV !== 'production' && err.stack && status === 500 ? { stack: err.stack } : {}),
  })
}
