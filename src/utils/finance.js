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

export function getCategoryTotals(transactions, type) {
  const totals = transactions.reduce((accumulator, transaction) => {
    if (transaction.type !== type) return accumulator

    const current = accumulator[transaction.category] ?? {
      amount: 0,
      count: 0,
    }
    current.amount += transaction.amount
    current.count += 1
    accumulator[transaction.category] = current

    return accumulator
  }, {})

  return Object.entries(totals)
    .map(([category, { amount, count }]) => ({ category, amount, count }))
    .sort((a, b) => b.amount - a.amount)
}

export function getExpensesByCategory(transactions) {
  return getCategoryTotals(transactions, 'expense')
}
