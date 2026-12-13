import { clampLimit, clampOffset } from './offsetPagination.js'

const SORT = {
  occurredAt: { audit: 'created_at', client: 'created_at' },
  event: { audit: 'action', client: 'action' },
  resource: { audit: 'subject_label', client: 'subject_label' },
  performedBy: {
    audit: "LOWER(COALESCE(metadata->>'performedByLabel', actor_user_id::text, ''))",
    client: "LOWER(COALESCE(metadata->>'performedByLabel', ''))",
  },
}

export function parseHistoryListQuery(query = {}, { mode = 'audit' } = {}) {
  const limit = clampLimit(query.limit)
  const offset = clampOffset(query.offset)
  const q = typeof query.q === 'string' ? query.q.trim() : ''
  const sortKey = typeof query.sort === 'string' && SORT[query.sort] ? query.sort : 'occurredAt'
  const order = query.order === 'asc' ? 'ASC' : 'DESC'
  const sortSql = SORT[sortKey][mode]
  return { limit, offset, sortKey, order, sortSql, q }
}