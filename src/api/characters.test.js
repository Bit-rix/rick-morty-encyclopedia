import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { fetchCharacters } from './characters.js'

describe('fetchCharacters', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn())
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('повертає список персонажів при успішній відповіді', async () => {
    const data = {
      info: { count: 1, pages: 1, next: null, prev: null },
      results: [{ id: 1, name: 'Rick Sanchez' }],
    }
    fetch.mockResolvedValue({ ok: true, status: 200, json: async () => data })

    const result = await fetchCharacters({ page: 1 })

    expect(result.results).toHaveLength(1)
    expect(result.results[0].name).toBe('Rick Sanchez')
  })

  it('повертає порожній список при 404', async () => {
    fetch.mockResolvedValue({
      ok: false,
      status: 404,
      json: async () => ({ error: 'There is nothing here' }),
    })

    const result = await fetchCharacters({ name: 'qwerty' })

    expect(result.results).toEqual([])
  })

  it('кидає помилку при відповіді 500', async () => {
    fetch.mockResolvedValue({ ok: false, status: 500, json: async () => ({}) })

    await expect(fetchCharacters()).rejects.toThrow('500')
  })

  it('кидає помилку, якщо fetch відхилено', async () => {
    fetch.mockRejectedValue(new Error('Network error'))

    await expect(fetchCharacters()).rejects.toThrow('Network error')
  })

  it('викликає fetch з очікуваним URL', async () => {
    fetch.mockResolvedValue({ ok: true, status: 200, json: async () => ({ results: [] }) })

    await fetchCharacters({ name: 'rick', status: 'alive', page: 2 })

    expect(fetch).toHaveBeenCalledWith(
      'https://rickandmortyapi.com/api/character?name=rick&status=alive&page=2'
    )
  })
})