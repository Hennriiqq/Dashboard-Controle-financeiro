import { describe, expect, it } from 'vitest'
import {
  filterTransactionsByMonth,
  getCategoryTotals,
  getMonthlyTotals,
  summarizeTransactions,
} from './finance'

const transactions = [
  {
    id: '1',
    description: 'Salário',
    amount: 5000,
    type: 'income',
    category: 'Salário',
    date: '2026-03-05',
  },
  {
    id: '2',
    description: 'Mercado',
    amount: 1200,
    type: 'expense',
    category: 'Alimentação',
    date: '2026-03-10',
  },
  {
    id: '3',
    description: 'Aluguel',
    amount: 800,
    type: 'expense',
    category: 'Moradia',
    date: '2026-02-01',
  },
]

describe('summarizeTransactions', () => {
  it('soma receitas, despesas e saldo', () => {
    expect(summarizeTransactions(transactions)).toMatchObject({
      income: 5000,
      expenses: 2000,
      balance: 3000,
      incomeCount: 1,
      expenseCount: 2,
    })
  })
})

describe('filterTransactionsByMonth', () => {
  it('filtra pelo mês informado', () => {
    expect(
      filterTransactionsByMonth(transactions, '2026-03').map((item) => item.id),
    ).toEqual(['1', '2'])
  })
})

describe('getCategoryTotals', () => {
  it('agrupa e ordena por valor', () => {
    expect(getCategoryTotals(transactions, 'expense')).toEqual([
      { category: 'Alimentação', amount: 1200, count: 1 },
      { category: 'Moradia', amount: 800, count: 1 },
    ])
  })
})

describe('getMonthlyTotals', () => {
  it('preenche meses sem lançamentos com zero', () => {
    const months = [
      { key: '2026-01', label: 'Jan' },
      { key: '2026-02', label: 'Fev' },
      { key: '2026-03', label: 'Mar' },
    ]

    expect(getMonthlyTotals(transactions, months)).toEqual([
      { month: 'Jan', receitas: 0, despesas: 0 },
      { month: 'Fev', receitas: 0, despesas: 800 },
      { month: 'Mar', receitas: 5000, despesas: 1200 },
    ])
  })
})
