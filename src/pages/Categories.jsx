import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import PeriodNavigator from '../components/ui/PeriodNavigator'
import { formatMonthLabel, shiftMonthKey } from '../utils/date'
import {
  filterTransactionsByMonth,
  formatCurrency,
  getCategoryTotals,
} from '../utils/finance'

function CategoryCard({
  title,
  description,
  emptyLabel,
  icon: Icon,
  tone,
  data,
}) {
  const toneClasses =
    tone === 'negative'
      ? 'bg-negative-surface text-negative'
      : 'bg-positive-surface text-positive'
  const barClasses = tone === 'negative' ? 'bg-negative' : 'bg-positive'

  const total = data.reduce((sum, item) => sum + item.amount, 0)
  const maxAmount = data[0]?.amount ?? 0

  return (
    <article className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-sm font-semibold text-foreground">{title}</h3>
          <p className="mt-1 text-xs text-muted">{description}</p>
        </div>
        <span
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${toneClasses}`}
        >
          <Icon size={20} />
        </span>
      </div>

      {data.length === 0 ? (
        <p className="mt-6 rounded-xl border border-dashed border-border px-4 py-10 text-center text-sm text-muted">
          {emptyLabel}
        </p>
      ) : (
        <ul className="mt-5 space-y-4">
          {data.map((item) => {
            const percentage = total > 0 ? (item.amount / total) * 100 : 0
            const barWidth = maxAmount > 0 ? (item.amount / maxAmount) * 100 : 0

            return (
              <li key={item.category}>
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="font-medium text-foreground">
                    {item.category}
                  </span>
                  <span className="text-muted-foreground">
                    {formatCurrency(item.amount)}
                  </span>
                </div>

                <div className="mt-2 h-2 overflow-hidden rounded-full bg-surface-muted">
                  <div
                    className={`h-full rounded-full ${barClasses}`}
                    style={{ width: `${barWidth}%` }}
                  />
                </div>

                <div className="mt-1 flex items-center justify-between text-xs text-muted">
                  <span>
                    {item.count}{' '}
                    {item.count === 1 ? 'lançamento' : 'lançamentos'}
                  </span>
                  <span>{percentage.toFixed(0)}%</span>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </article>
  )
}

function Categories({ transactions, selectedMonth, onMonthChange }) {
  const monthlyTransactions = filterTransactionsByMonth(
    transactions,
    selectedMonth,
  )
  const monthLabel = formatMonthLabel(selectedMonth)
  const expenseData = getCategoryTotals(monthlyTransactions, 'expense')
  const incomeData = getCategoryTotals(monthlyTransactions, 'income')

  const totalExpenses = expenseData.reduce((sum, item) => sum + item.amount, 0)
  const totalIncome = incomeData.reduce((sum, item) => sum + item.amount, 0)

  return (
    <section className="mx-auto w-full max-w-6xl space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            Categorias
          </h2>
          <p className="mt-1 text-sm text-muted">
            Como suas receitas e despesas se distribuem em {monthLabel}.
          </p>
        </div>

        <PeriodNavigator
          label={monthLabel}
          onPrevious={() => onMonthChange(shiftMonthKey(selectedMonth, -1))}
          onNext={() => onMonthChange(shiftMonthKey(selectedMonth, 1))}
          previousLabel="Mês anterior"
          nextLabel="Próximo mês"
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <CategoryCard
          title="Despesas"
          description={`${formatCurrency(totalExpenses)} no total`}
          emptyLabel={`Nenhuma despesa registrada em ${monthLabel}.`}
          icon={ArrowDownRight}
          tone="negative"
          data={expenseData}
        />
        <CategoryCard
          title="Receitas"
          description={`${formatCurrency(totalIncome)} no total`}
          emptyLabel={`Nenhuma receita registrada em ${monthLabel}.`}
          icon={ArrowUpRight}
          tone="positive"
          data={incomeData}
        />
      </div>
    </section>
  )
}

export default Categories
