import { LayoutDashboard } from 'lucide-react'
import { user } from '../data/user'

function Dashboard() {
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

      <div className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-50 text-brand-600">
          <LayoutDashboard size={22} />
        </span>
        <h3 className="mt-4 text-base font-semibold text-slate-900">
          Seu dashboard começa aqui
        </h3>
        <p className="mt-1 max-w-sm text-sm text-slate-500">
          Os indicadores de saldo, receitas e despesas aparecerão nesta área.
        </p>
      </div>
    </section>
  )
}

export default Dashboard
