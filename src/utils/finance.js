const currencyFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
})

const compactCurrencyFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  notation: 'compact',
  maximumFractionDigits: 1,
})

const shortMonthFormatter = new Intl.DateTimeFormat('pt-BR', {
  month: 'short',
})

export function formatCurrency(value) {
  return currencyFormatter.format(value)
}

export function formatCompactCurrency(value) {
  return compactCurrencyFormatter.format(value)
}

export function filterTransactionsByMonth(transactions, monthKey) {
  return transactions.filter((transaction) =>
    transaction.date.startsWith(monthKey),
  )
}

export function summarizeTransactions(transactions) {
  return transactions.reduce(
    (summary, transaction) => {
      if (transaction.type === 'income') {
        summary.income += transaction.amount
        summary.incomeCount += 1
      } else {
        summary.expenses += transaction.amount
        summary.expenseCount += 1
      }

      summary.balance = summary.income - summary.expenses
      return summary
    },
    {
      income: 0,
      expenses: 0,
      balance: 0,
      incomeCount: 0,
      expenseCount: 0,
    },
  )
}

export function getLastMonthKeys(count) {
  const now = new Date()

  return Array.from({ length: count }, (_, index) => {
    const date = new Date(
      now.getFullYear(),
      now.getMonth() - (count - 1 - index),
      1,
    )
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
    const label = shortMonthFormatter.format(date).replace('.', '')

    return {
      key,
      label: label.charAt(0).toUpperCase() + label.slice(1),
    }
  })
}

export function getMonthlyTotals(transactions, months) {
  return months.map(({ key, label }) => {
    const summary = summarizeTransactions(
      transactions.filter((transaction) => transaction.date.startsWith(key)),
    )

    return {
      month: label,
      receitas: summary.income,
      despesas: summary.expenses,
    }
  })
}

export function getExpensesByCategory(transactions) {
  const totals = transactions.reduce((accumulator, transaction) => {
    if (transaction.type !== 'expense') return accumulator

    accumulator[transaction.category] =
      (accumulator[transaction.category] ?? 0) + transaction.amount

    return accumulator
  }, {})

  return Object.entries(totals)
    .map(([category, amount]) => ({ category, amount }))
    .sort((a, b) => b.amount - a.amount)
}
