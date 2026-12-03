export const expenseCategories = [
  'Alimentação',
  'Moradia',
  'Utilidades',
  'Saúde',
  'Lazer',
  'Transporte',
  'Educação',
  'Outros',
]

export const incomeCategories = [
  'Salário',
  'Freelance',
  'Investimentos',
  'Outros',
]

export const categories = [
  ...new Set([...incomeCategories, ...expenseCategories]),
]

const defaultCategories = {
  income: 'Salário',
  expense: 'Alimentação',
}

export function getCategoriesByType(type) {
  return type === 'income' ? incomeCategories : expenseCategories
}

export function getDefaultCategory(type) {
  return defaultCategories[type] ?? defaultCategories.expense
}
