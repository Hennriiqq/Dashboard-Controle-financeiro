import { lazy, Suspense, useState } from 'react'
import { ArrowDownRight, ArrowUpRight, Pencil, Wallet } from 'lucide-react'
import ChartCard from '../components/dashboard/ChartCard'
import ManageTransactionsModal from '../components/dashboard/ManageTransactionsModal'
import SummaryCard from '../components/dashboard/SummaryCard'
import { currentMonth } from '../data/transactions'
import { user } from '../data/user'
import {
  filterTransactionsByMonth,
  formatCurrency,
  getExpensesByCategory,
  getLastMonthKeys,
  getMonthlyTotals,
  summarizeTransactions,
} from '../utils/finance'

const months = getLastMonthKeys(6)

const IncomeExpenseChart = lazy(() =>
  import('../components/dashboard/IncomeExpenseChart'),
)
const ExpensesByCategoryChart = lazy(() =>
  import('../components/dashboard/ExpensesByCategoryChart'),
)

function ChartSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="mb-4 h-3 w-28 rounded-full bg-surface-muted" />
      <div className="h-64 rounded-xl bg-surface-muted" />
    </div>
  )
}

function EditAction({ label, tone, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`inline-flex shrink-0 items-center gap-1 text-xs font-medium transition hover:underline ${
        tone === 'income' ? 'text-positive' : 'text-negative'
      }`}
    >
      <Pencil size={12} />
      Editar
    </button>
  )
}

function Dashboard({ transactions, onUpdateTransaction }) {
  const [managingType, setManagingType] = useState(null)

  const monthlyTransactions = filterTransactionsByMonth(
    transactions,
    currentMonth,
  )
  const summary = summarizeTransactions(monthlyTransactions)
  const monthlyData = getMonthlyTotals(transactions, months)
  const categoryData = getExpensesByCategory(monthlyTransactions)

  const incomeTransactions = monthlyTransactions
    .filter((transaction) => transaction.type === 'income')
    .sort((a, b) => b.date.localeCompare(a.date))
  const expenseTransactions = monthlyTransactions
    .filter((transaction) => transaction.type === 'expense')
    .sort((a, b) => b.date.localeCompare(a.date))

  return (
    <section className="mx-auto w-full max-w-6xl space-y-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">
          Bem-vindo de volta, {user.shortName}
        </h2>
        <p className="mt-1 text-sm text-muted">
          Aqui está uma visão geral da sua vida financeira.
        </p>
      </div>

      <div>
        <h3 className="mb-3 text-sm font-semibold text-foreground">
          Resumo do mês
        </h3>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <SummaryCard
            title="Saldo do mês"
            value={formatCurrency(summary.balance)}
            description="Resultado das receitas menos as despesas"
            icon={Wallet}
            tone="dark"
          />
          <SummaryCard
            title="Receitas"
            value={formatCurrency(summary.income)}
            description="Entradas registradas neste mês"
            icon={ArrowUpRight}
            tone="brand"
            action={
              <EditAction
                label="Editar receitas"
                tone="income"
                onClick={() => setManagingType('income')}
              />
            }
          />
          <SummaryCard
            title="Despesas"
            value={formatCurrency(summary.expenses)}
            description="Saídas registradas neste mês"
            icon={ArrowDownRight}
            tone="danger"
            action={
              <EditAction
                label="Editar despesas"
                tone="expense"
                onClick={() => setManagingType('expense')}
              />
            }
          />
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-sm font-semibold text-foreground">Análises</h3>
        <div className="grid gap-4 xl:grid-cols-2">
          <ChartCard
            title="Evolução mensal"
            description="Receitas e despesas nos últimos 6 meses"
          >
            <Suspense fallback={<ChartSkeleton />}>
              <IncomeExpenseChart data={monthlyData} />
            </Suspense>
          </ChartCard>

          <ChartCard
            title="Gastos por categoria"
            description="Distribuição das despesas do mês atual"
          >
            <Suspense fallback={<ChartSkeleton />}>
              <ExpensesByCategoryChart
                data={categoryData}
                total={summary.expenses}
              />
            </Suspense>
          </ChartCard>
        </div>
      </div>

      {managingType && (
        <ManageTransactionsModal
          type={managingType}
          transactions={
            managingType === 'income'
              ? incomeTransactions
              : expenseTransactions
          }
          onUpdate={onUpdateTransaction}
          onClose={() => setManagingType(null)}
        />
      )}
    </section>
  )
}

export default Dashboard
