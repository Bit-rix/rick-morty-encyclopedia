import { buildQuery } from '../utils/buildQuery.js'

const BASE_URL = 'https://rickandmortyapi.com/api'

export async function fetchCharacters({ name, status, page = 1 } = {}) {
  const query = buildQuery({ name, status, page })
  const response = await fetch(`${BASE_URL}/character?${query}`)

  if (response.status === 404) {
    return { info: { count: 0, pages: 0, next: null, prev: null }, results: [] }
  }

  if (!response.ok) {
    throw new Error('Помилка сервера: ' + response.status)
  }

  return await response.json()
}