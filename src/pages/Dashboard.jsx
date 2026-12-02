import {
  ArrowDownRight,
  ArrowUpRight,
  ChartPie,
  Wallet,
} from 'lucide-react'
import SummaryCard from '../components/dashboard/SummaryCard'
import { currentMonth } from '../data/transactions'
import { user } from '../data/user'
import {
  filterTransactionsByMonth,
  formatCurrency,
  summarizeTransactions,
} from '../utils/finance'

function Dashboard({ transactions }) {
  const monthlyTransactions = filterTransactionsByMonth(
    transactions,
    currentMonth,
  )
  const summary = summarizeTransactions(monthlyTransactions)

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

      <div className="flex min-h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500">
          <ChartPie size={22} />
        </span>
        <h3 className="mt-4 text-base font-semibold text-slate-900">
          Mais detalhes em breve
        </h3>
        <p className="mt-1 max-w-sm text-sm text-slate-500">
          Os gráficos de evolução e de gastos por categoria serão adicionados
          nas próximas etapas.
        </p>
      </div>
    </section>
  )
}

export default Dashboard
