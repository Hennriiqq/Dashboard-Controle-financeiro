const now = new Date()

function getMonthKey(monthsAgo = 0) {
  const date = new Date(now.getFullYear(), now.getMonth() - monthsAgo, 1)
  const month = String(date.getMonth() + 1).padStart(2, '0')

  return `${date.getFullYear()}-${month}`
}

const dateInMonth = (month, day) =>
  `${month}-${String(day).padStart(2, '0')}`

export const currentMonth = getMonthKey(0)

const currentTransactions = [
  {
    id: 'tx-1',
    description: 'Salário',
    amount: 5200,
    type: 'income',
    category: 'Salário',
    date: dateInMonth(currentMonth, 5),
  },
  {
    id: 'tx-2',
    description: 'Freelance de design',
    amount: 850,
    type: 'income',
    category: 'Freelance',
    date: dateInMonth(currentMonth, 18),
  },
  {
    id: 'tx-3',
    description: 'Aluguel',
    amount: 1450,
    type: 'expense',
    category: 'Moradia',
    date: dateInMonth(currentMonth, 10),
  },
  {
    id: 'tx-4',
    description: 'Supermercado',
    amount: 620.45,
    type: 'expense',
    category: 'Alimentação',
    date: dateInMonth(currentMonth, 12),
  },
  {
    id: 'tx-5',
    description: 'Conta de luz',
    amount: 128.9,
    type: 'expense',
    category: 'Utilidades',
    date: dateInMonth(currentMonth, 15),
  },
  {
    id: 'tx-6',
    description: 'Internet',
    amount: 99.9,
    type: 'expense',
    category: 'Utilidades',
    date: dateInMonth(currentMonth, 15),
  },
  {
    id: 'tx-7',
    description: 'Academia',
    amount: 119.9,
    type: 'expense',
    category: 'Saúde',
    date: dateInMonth(currentMonth, 8),
  },
  {
    id: 'tx-8',
    description: 'Streaming',
    amount: 39.9,
    type: 'expense',
    category: 'Lazer',
    date: dateInMonth(currentMonth, 20),
  },
  {
    id: 'tx-9',
    description: 'Gasolina',
    amount: 240,
    type: 'expense',
    category: 'Transporte',
    date: dateInMonth(currentMonth, 18),
  },
]

const previousMonths = [
  {
    monthsAgo: 1,
    salary: 5200,
    freelance: 0,
    rent: 1450,
    groceries: 598.4,
    utilities: 212.3,
    leisure: 129.9,
    transport: 245,
  },
  {
    monthsAgo: 2,
    salary: 5200,
    freelance: 650,
    rent: 1450,
    groceries: 610.1,
    utilities: 220.75,
    leisure: 159.8,
    transport: 275,
  },
  {
    monthsAgo: 3,
    salary: 5200,
    freelance: 0,
    rent: 1450,
    groceries: 589.75,
    utilities: 205.6,
    leisure: 99.9,
    transport: 230,
  },
  {
    monthsAgo: 4,
    salary: 4800,
    freelance: 400,
    rent: 1400,
    groceries: 634.2,
    utilities: 215.3,
    leisure: 139.8,
    transport: 260,
  },
  {
    monthsAgo: 5,
    salary: 4800,
    freelance: 0,
    rent: 1400,
    groceries: 512.9,
    utilities: 198.5,
    leisure: 89.9,
    transport: 210,
  },
]

const historyTransactions = previousMonths.flatMap((month) => {
  const monthKey = getMonthKey(month.monthsAgo)

  const entries = [
    {
      description: 'Salário',
      amount: month.salary,
      type: 'income',
      category: 'Salário',
      date: dateInMonth(monthKey, 5),
    },
    ...(month.freelance > 0
      ? [
          {
            description: 'Freelance',
            amount: month.freelance,
            type: 'income',
            category: 'Freelance',
            date: dateInMonth(monthKey, 18),
          },
        ]
      : []),
    {
      description: 'Aluguel',
      amount: month.rent,
      type: 'expense',
      category: 'Moradia',
      date: dateInMonth(monthKey, 10),
    },
    {
      description: 'Supermercado',
      amount: month.groceries,
      type: 'expense',
      category: 'Alimentação',
      date: dateInMonth(monthKey, 12),
    },
    {
      description: 'Contas de casa',
      amount: month.utilities,
      type: 'expense',
      category: 'Utilidades',
      date: dateInMonth(monthKey, 15),
    },
    {
      description: 'Lazer',
      amount: month.leisure,
      type: 'expense',
      category: 'Lazer',
      date: dateInMonth(monthKey, 20),
    },
    {
      description: 'Gasolina',
      amount: month.transport,
      type: 'expense',
      category: 'Transporte',
      date: dateInMonth(monthKey, 18),
    },
  ]

  return entries.map((entry, index) => ({
    ...entry,
    id: `history-${month.monthsAgo}-${index}`,
  }))
})

export const sampleTransactions = [
  ...historyTransactions,
  ...currentTransactions,
]
