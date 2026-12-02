const currencyFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
})

export function formatCurrency(value) {
  return currencyFormatter.format(value)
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
