import { lazy, Suspense, useState } from 'react'
import {
  ArrowDownRight,
  ArrowUpRight,
  Pencil,
  Plus,
  Wallet,
} from 'lucide-react'
import ChartCard from '../components/dashboard/ChartCard'
import ManageTransactionsModal from '../components/dashboard/ManageTransactionsModal'
import SummaryCard from '../components/dashboard/SummaryCard'
import TransactionModal from '../components/transactions/TransactionModal'
import PeriodNavigator from '../components/ui/PeriodNavigator'
import {
  formatMonthLabel,
  getMonthKeysEndingAt,
  shiftMonthKey,
} from '../utils/date'
import {
  filterTransactionsByMonth,
  formatCurrency,
  getExpensesByCategory,
  getMonthlyTotals,
  summarizeTransactions,
} from '../utils/finance'

const CHART_MONTHS = 6

const IncomeExpenseChart = lazy(
  () => import('../components/dashboard/IncomeExpenseChart'),
)
const ExpensesByCategoryChart = lazy(
  () => import('../components/dashboard/ExpensesByCategoryChart'),
)

function ChartSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="mb-4 h-3 w-28 rounded-full bg-surface-muted" />
      <div className="h-64 rounded-xl bg-surface-muted" />
    </div>
  )
}

function CardAction({ label, text, tone, onClick, icon: Icon }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`inline-flex shrink-0 items-center gap-1 text-xs font-medium transition hover:underline ${
        tone === 'income' ? 'text-positive' : 'text-negative'
      }`}
    >
      <Icon size={12} />
      {text}
    </button>
  )
}

function Dashboard({
  transactions,
  selectedMonth,
  onMonthChange,
  onAddTransaction,
  onUpdateTransaction,
}) {
  const [managingType, setManagingType] = useState(null)
  const [addingType, setAddingType] = useState(null)

  const monthlyTransactions = filterTransactionsByMonth(
    transactions,
    selectedMonth,
  )
  const months = getMonthKeysEndingAt(selectedMonth, CHART_MONTHS)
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
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            Bem-vindo de volta
          </h2>
          <p className="mt-1 text-sm text-muted">
            Aqui está uma visão geral da sua vida financeira.
          </p>
        </div>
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
              <div className="flex items-center gap-3">
                <CardAction
                  label="Adicionar receita"
                  text="Adicionar"
                  tone="income"
                  icon={Plus}
                  onClick={() => setAddingType('income')}
                />
                <CardAction
                  label="Editar receitas"
                  text="Editar"
                  tone="income"
                  icon={Pencil}
                  onClick={() => setManagingType('income')}
                />
              </div>
            }
          />
          <SummaryCard
            title="Despesas"
            value={formatCurrency(summary.expenses)}
            description="Saídas registradas neste mês"
            icon={ArrowDownRight}
            tone="danger"
            action={
              <div className="flex items-center gap-3">
                <CardAction
                  label="Adicionar despesa"
                  text="Adicionar"
                  tone="expense"
                  icon={Plus}
                  onClick={() => setAddingType('expense')}
                />
                <CardAction
                  label="Editar despesas"
                  text="Editar"
                  tone="expense"
                  icon={Pencil}
                  onClick={() => setManagingType('expense')}
                />
              </div>
            }
          />
        </div>
      </div>

      <div>
        <div className="mb-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="text-sm font-semibold text-foreground">Análises</h3>
          <PeriodNavigator
            label={formatMonthLabel(selectedMonth)}
            onPrevious={() => onMonthChange(shiftMonthKey(selectedMonth, -1))}
            onNext={() => onMonthChange(shiftMonthKey(selectedMonth, 1))}
            previousLabel="Mês anterior"
            nextLabel="Próximo mês"
          />
        </div>

        <div className="grid gap-4 xl:grid-cols-2">
          <ChartCard
            title="Últimos meses"
            description={`Receitas e despesas nos 6 meses até ${formatMonthLabel(selectedMonth)}`}
          >
            <Suspense fallback={<ChartSkeleton />}>
              <IncomeExpenseChart data={monthlyData} />
            </Suspense>
          </ChartCard>

          <ChartCard
            title="Gastos por categoria"
            description={`Distribuição das despesas de ${formatMonthLabel(selectedMonth)}`}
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
          monthLabel={formatMonthLabel(selectedMonth)}
          transactions={
            managingType === 'income' ? incomeTransactions : expenseTransactions
          }
          onUpdate={onUpdateTransaction}
          onClose={() => setManagingType(null)}
        />
      )}

      {addingType && (
        <TransactionModal
          transaction={null}
          defaultType={addingType}
          onClose={() => setAddingType(null)}
          onSubmit={(data) => {
            onAddTransaction(data)
            setAddingType(null)
          }}
        />
      )}
    </section>
  )
}

export default Dashboard
