const now = new Date()
const monthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`
const day = (value) => `${monthKey}-${String(value).padStart(2, '0')}`

export const currentMonth = monthKey

export const sampleTransactions = [
  {
    id: 'tx-1',
    description: 'Salário',
    amount: 5200,
    type: 'income',
    category: 'Salário',
    date: day(5),
  },
  {
    id: 'tx-2',
    description: 'Freelance de design',
    amount: 850,
    type: 'income',
    category: 'Freelance',
    date: day(18),
  },
  {
    id: 'tx-3',
    description: 'Aluguel',
    amount: 1450,
    type: 'expense',
    category: 'Moradia',
    date: day(10),
  },
  {
    id: 'tx-4',
    description: 'Supermercado',
    amount: 620.45,
    type: 'expense',
    category: 'Alimentação',
    date: day(12),
  },
  {
    id: 'tx-5',
    description: 'Conta de luz',
    amount: 128.9,
    type: 'expense',
    category: 'Utilidades',
    date: day(15),
  },
  {
    id: 'tx-6',
    description: 'Internet',
    amount: 99.9,
    type: 'expense',
    category: 'Utilidades',
    date: day(15),
  },
  {
    id: 'tx-7',
    description: 'Academia',
    amount: 119.9,
    type: 'expense',
    category: 'Saúde',
    date: day(8),
  },
  {
    id: 'tx-8',
    description: 'Streaming',
    amount: 39.9,
    type: 'expense',
    category: 'Lazer',
    date: day(20),
  },
  {
    id: 'tx-9',
    description: 'Gasolina',
    amount: 240,
    type: 'expense',
    category: 'Transporte',
    date: day(18),
  },
]
