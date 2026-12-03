import { describe, expect, it } from 'vitest'
import {
  extractTransactionsFromBackup,
  normalizeTransaction,
  normalizeTransactions,
} from './transactions'

const validTransaction = {
  id: 'abc',
  description: ' Mercado ',
  amount: '120.5',
  type: 'expense',
  category: 'Alimentação',
  date: '2026-03-10',
}

describe('normalizeTransaction', () => {
  it('normaliza os campos válidos', () => {
    expect(normalizeTransaction(validTransaction)).toEqual({
      id: 'abc',
      description: 'Mercado',
      amount: 120.5,
      type: 'expense',
      category: 'Alimentação',
      date: '2026-03-10',
    })
  })

  it('rejeita dados inválidos', () => {
    expect(normalizeTransaction({ ...validTransaction, amount: 0 })).toBeNull()
    expect(
      normalizeTransaction({ ...validTransaction, type: 'transfer' }),
    ).toBeNull()
    expect(
      normalizeTransaction({ ...validTransaction, date: '31/02/2026' }),
    ).toBeNull()
    expect(
      normalizeTransaction({ ...validTransaction, date: '2026-02-31' }),
    ).toBeNull()
    expect(
      normalizeTransaction({ ...validTransaction, description: '   ' }),
    ).toBeNull()
  })

  it('gera um id quando ele não existe', () => {
    const result = normalizeTransaction({ ...validTransaction, id: undefined })

    expect(result.id).toBeTruthy()
  })

  it('usa a categoria padrão quando ela está vazia', () => {
    expect(
      normalizeTransaction({ ...validTransaction, category: ' ' }).category,
    ).toBe('Outros')
  })
})

describe('normalizeTransactions', () => {
  it('descarta entradas inválidas', () => {
    expect(
      normalizeTransactions([validTransaction, null, { foo: 'bar' }]),
    ).toHaveLength(1)
  })

  it('retorna vazio quando o valor não é um array', () => {
    expect(normalizeTransactions({})).toEqual([])
  })
})

describe('extractTransactionsFromBackup', () => {
  it('aceita um array direto ou um objeto com transactions', () => {
    expect(extractTransactionsFromBackup([validTransaction])).toHaveLength(1)
    expect(
      extractTransactionsFromBackup({ transactions: [validTransaction] }),
    ).toHaveLength(1)
  })

  it('retorna vazio para formatos desconhecidos', () => {
    expect(extractTransactionsFromBackup({ data: [] })).toEqual([])
  })
})
