export function buildQuery({ name, status, page } = {}) {
  const params = []

  if (name && name.trim()) {
    params.push('name=' + encodeURIComponent(name.trim()))
  }
  if (status) {
    params.push('status=' + encodeURIComponent(status))
  }
  if (page) {
    params.push('page=' + page)
  }

  return params.join('&')
}