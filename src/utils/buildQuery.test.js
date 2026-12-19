import { describe, it, expect } from 'vitest'
import { buildQuery } from './buildQuery.js'

describe('buildQuery', () => {
  it('формує рядок з усіма параметрами', () => {
    expect(buildQuery({ name: 'rick', status: 'alive', page: 2 })).toBe(
      'name=rick&status=alive&page=2'
    )
  })

  it('пропускає порожні параметри', () => {
    expect(buildQuery({ name: '', status: '', page: 1 })).toBe('page=1')
  })

  it('кодує спецсимволи', () => {
    expect(buildQuery({ name: 'rick & morty' })).toBe('name=rick%20%26%20morty')
  })

  it('повертає порожній рядок без параметрів', () => {
    expect(buildQuery({})).toBe('')
  })
})