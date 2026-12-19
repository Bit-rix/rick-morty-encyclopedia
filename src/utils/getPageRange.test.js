import { describe, it, expect } from 'vitest'
import { getPageRange } from './getPageRange.js'

describe('getPageRange', () => {
  it('на першій сторінці немає кнопки назад', () => {
    expect(getPageRange(1, 5)).toEqual({ page: 1, total: 5, hasPrev: false, hasNext: true })
  })

  it('на останній сторінці немає кнопки вперед', () => {
    expect(getPageRange(5, 5)).toEqual({ page: 5, total: 5, hasPrev: true, hasNext: false })
  })

  it('у середині доступні обидві кнопки', () => {
    const range = getPageRange(3, 5)
    expect(range.hasPrev).toBe(true)
    expect(range.hasNext).toBe(true)
  })

  it('виправляє некоректні значення', () => {
    expect(getPageRange(10, 3).page).toBe(3)
    expect(getPageRange(0, 0)).toEqual({ page: 1, total: 1, hasPrev: false, hasNext: false })
  })
})