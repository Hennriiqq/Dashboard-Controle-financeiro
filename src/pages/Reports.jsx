import { useState } from 'react'
import { ArrowDownRight, ArrowUpRight, Wallet } from 'lucide-react'
import SummaryCard from '../components/dashboard/SummaryCard'
import PeriodNavigator from '../components/ui/PeriodNavigator'
import { getYearMonthKeys } from '../utils/date'
import { formatCurrency, getMonthlyTotals } from '../utils/finance'

const currentYear = new Date().getFullYear()

function Reports({ transactions }) {
  const [selectedYear, setSelectedYear] = useState(currentYear)
  const months = getYearMonthKeys(selectedYear)
  const monthlyData = getMonthlyTotals(transactions, months)

  const totals = monthlyData.reduce(
    (accumulator, month) => {
      accumulator.income += month.receitas
      accumulator.expenses += month.despesas
      accumulator.balance += month.receitas - month.despesas
      return accumulator
    },
    { income: 0, expenses: 0, balance: 0 },
  )

  const averageIncome = totals.income / months.length
  const averageExpenses = totals.expenses / months.length

  return (
    <section className="mx-auto w-full max-w-6xl space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            Relatórios
          </h2>
          <p className="mt-1 text-sm text-muted">
            Resumo do ano de {selectedYear} das suas finanças.
          </p>
        </div>

        <PeriodNavigator
          label={`Ano de ${selectedYear}`}
          onPrevious={() => setSelectedYear((year) => year - 1)}
          onNext={() => setSelectedYear((year) => year + 1)}
          previousLabel="Ano anterior"
          nextLabel="Próximo ano"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <SummaryCard
          title="Média de receitas"
          value={formatCurrency(averageIncome)}
          description={`Por mês em ${selectedYear}`}
          icon={ArrowUpRight}
          tone="brand"
        />
        <SummaryCard
          title="Média de despesas"
          value={formatCurrency(averageExpenses)}
          description={`Por mês em ${selectedYear}`}
          icon={ArrowDownRight}
          tone="danger"
        />
        <SummaryCard
          title="Saldo do período"
          value={formatCurrency(totals.balance)}
          description="Soma dos saldos mensais"
          icon={Wallet}
          tone="dark"
        />
      </div>

      <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
        <div className="border-b border-border px-5 py-4">
          <h3 className="text-sm font-semibold text-foreground">
            Detalhamento mensal
          </h3>
          <p className="mt-1 text-xs text-muted">
            Receitas, despesas e saldo de cada mês.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-border text-sm">
            <thead className="bg-surface-muted text-left text-xs font-semibold tracking-wide text-muted uppercase">
              <tr>
                <th scope="col" className="px-5 py-3">
                  Mês
                </th>
                <th scope="col" className="px-5 py-3 text-right">
                  Receitas
                </th>
                <th scope="col" className="px-5 py-3 text-right">
                  Despesas
                </th>
                <th scope="col" className="px-5 py-3 text-right">
                  Saldo
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {monthlyData.map((month) => {
                const balance = month.receitas - month.despesas

                return (
                  <tr
                    key={month.month}
                    className="transition hover:bg-surface-muted/70"
                  >
                    <td className="px-5 py-4 font-medium text-foreground">
                      {month.month}
                    </td>
                    <td className="px-5 py-4 text-right whitespace-nowrap text-positive">
                      {formatCurrency(month.receitas)}
                    </td>
                    <td className="px-5 py-4 text-right whitespace-nowrap text-negative">
                      {formatCurrency(month.despesas)}
                    </td>
                    <td
                      className={`px-5 py-4 text-right font-semibold whitespace-nowrap ${
                        balance >= 0 ? 'text-positive' : 'text-negative'
                      }`}
                    >
                      {formatCurrency(balance)}
                    </td>
                  </tr>
                )
              })}
            </tbody>
            <tfoot className="bg-surface-muted/60">
              <tr>
                <td className="px-5 py-3 text-xs font-semibold tracking-wide text-muted uppercase">
                  Total
                </td>
                <td className="px-5 py-3 text-right font-semibold whitespace-nowrap text-positive">
                  {formatCurrency(totals.income)}
                </td>
                <td className="px-5 py-3 text-right font-semibold whitespace-nowrap text-negative">
                  {formatCurrency(totals.expenses)}
                </td>
                <td
                  className={`px-5 py-3 text-right font-semibold whitespace-nowrap ${
                    totals.balance >= 0 ? 'text-positive' : 'text-negative'
                  }`}
                >
                  {formatCurrency(totals.balance)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </section>
  )
}

export default Reports
