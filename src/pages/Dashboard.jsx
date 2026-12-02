import { ArrowDownRight, ArrowUpRight, Wallet } from 'lucide-react'
import ChartCard from '../components/dashboard/ChartCard'
import ExpensesByCategoryChart from '../components/dashboard/ExpensesByCategoryChart'
import IncomeExpenseChart from '../components/dashboard/IncomeExpenseChart'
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

function Dashboard({ transactions }) {
  const monthlyTransactions = filterTransactionsByMonth(
    transactions,
    currentMonth,
  )
  const summary = summarizeTransactions(monthlyTransactions)
  const monthlyData = getMonthlyTotals(transactions, months)
  const categoryData = getExpensesByCategory(monthlyTransactions)

  return (
    <section className="mx-auto w-full max-w-6xl space-y-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          Bem-vindo de volta, {user.shortName}
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Aqui está uma visão geral da sua vida financeira.
        </p>
      </div>

      <div>
        <h3 className="mb-3 text-sm font-semibold text-slate-900">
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
          />
          <SummaryCard
            title="Despesas"
            value={formatCurrency(summary.expenses)}
            description="Saídas registradas neste mês"
            icon={ArrowDownRight}
            tone="danger"
          />
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-sm font-semibold text-slate-900">Análises</h3>
        <div className="grid gap-4 xl:grid-cols-2">
          <ChartCard
            title="Evolução mensal"
            description="Receitas e despesas nos últimos 6 meses"
          >
            <IncomeExpenseChart data={monthlyData} />
          </ChartCard>

          <ChartCard
            title="Gastos por categoria"
            description="Distribuição das despesas do mês atual"
          >
            <ExpensesByCategoryChart
              data={categoryData}
              total={summary.expenses}
            />
          </ChartCard>
        </div>
      </div>
    </section>
  )
}

export default Dashboard
