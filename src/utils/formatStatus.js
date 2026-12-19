const STATUSES = {
  alive: 'Живий',
  dead: 'Мертвий',
  unknown: 'Невідомо',
}

export function formatStatus(status) {
  const key = String(status).toLowerCase()
  return STATUSES[key] || 'Невідомо'
}