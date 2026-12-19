export function getPageRange(current, total) {
  const safeTotal = Math.max(1, total || 1)
  const page = Math.min(Math.max(1, current || 1), safeTotal)

  return {
    page,
    total: safeTotal,
    hasPrev: page > 1,
    hasNext: page < safeTotal,
  }
}