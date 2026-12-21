export const JOB_RECURRENCE_LABELS = {
  once: 'Once',
  hourly: 'Hourly',
  daily: 'Daily',
  weekly: 'Weekly',
}

export function recurrenceLabel(recurrence) {
  const key = String(recurrence ?? '').toLowerCase()
  return JOB_RECURRENCE_LABELS[key] ?? recurrence ?? ''
}