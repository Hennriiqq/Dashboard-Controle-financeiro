import { describe, expect, it } from 'vitest'
import {
  categories,
  expenseCategories,
  getCategoriesByType,
  getDefaultCategory,
  incomeCategories,
} from './categories'

describe('categorias por tipo', () => {
  it('usa as categorias de receita para receitas', () => {
    expect(getCategoriesByType('income')).toBe(incomeCategories)
    expect(getDefaultCategory('income')).toBe('Salário')
  })

  it('usa as categorias de despesa para despesas', () => {
    expect(getCategoriesByType('expense')).toBe(expenseCategories)
    expect(getDefaultCategory('expense')).toBe('Alimentação')
  })

  it('não repete categorias na lista completa', () => {
    expect(new Set(categories).size).toBe(categories.length)
  })
})
