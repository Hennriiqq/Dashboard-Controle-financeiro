import { describe, expect, it } from 'vitest'
import {
  formatMonthLabel,
  getMonthKeysEndingAt,
  getYearMonthKeys,
  shiftMonthKey,
} from './date'

describe('shiftMonthKey', () => {
  it('navega entre anos', () => {
    expect(shiftMonthKey('2026-01', -1)).toBe('2025-12')
    expect(shiftMonthKey('2026-12', 1)).toBe('2027-01')
    expect(shiftMonthKey('2026-06', 0)).toBe('2026-06')
  })
})

describe('getMonthKeysEndingAt', () => {
  it('retorna a quantidade pedida terminando no mês informado', () => {
    const keys = getMonthKeysEndingAt('2026-03', 6)

    expect(keys.map((item) => item.key)).toEqual([
      '2025-10',
      '2025-11',
      '2025-12',
      '2026-01',
      '2026-02',
      '2026-03',
    ])
  })
})

describe('getYearMonthKeys', () => {
  it('retorna os 12 meses do ano', () => {
    const keys = getYearMonthKeys(2026)

    expect(keys).toHaveLength(12)
    expect(keys[0].key).toBe('2026-01')
    expect(keys[11].key).toBe('2026-12')
  })
})

describe('formatMonthLabel', () => {
  it('inclui o mês e o ano', () => {
    expect(formatMonthLabel('2026-03')).toBe('Março de 2026')
  })
})
