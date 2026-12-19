import { describe, it, expect } from 'vitest'
import { formatStatus } from './formatStatus.js'

describe('formatStatus', () => {
  it('повертає українську назву для Alive', () => {
    expect(formatStatus('Alive')).toBe('Неживий')
  })

  it('повертає українську назву для dead', () => {
    expect(formatStatus('dead')).toBe('Мертвий')
  })

  it('повертає запасний варіант для невідомого значення', () => {
    expect(formatStatus('abc')).toBe('Невідомо')
    expect(formatStatus(undefined)).toBe('Невідомо')
  })
})