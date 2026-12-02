import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts'
import { formatCurrency } from '../../utils/finance'

const colors = [
  '#059669',
  '#0ea5e9',
  '#f59e0b',
  '#8b5cf6',
  '#ec4899',
  '#14b8a6',
  '#f97316',
  '#64748b',
  '#84cc16',
  '#6366f1',
]

function CategoryTooltip({ active, payload }) {
  if (!active || !payload?.length) return null

  const item = payload[0]

  return (
    <div className="rounded-xl border border-slate-200 bg-white px-3 py-2 shadow-lg">
      <p className="text-xs font-medium text-slate-500">{item.name}</p>
      <p className="text-sm font-semibold text-slate-900">
        {formatCurrency(item.value)}
      </p>
    </div>
  )
}

function ExpensesByCategoryChart({ data, total }) {
  if (data.length === 0) {
    return (
      <div className="flex h-52 items-center justify-center text-sm text-slate-500">
        Nenhuma despesa registrada neste mês.
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center gap-6 sm:flex-row">
      <div className="relative h-52 w-52 shrink-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="amount"
              nameKey="category"
              innerRadius={58}
              outerRadius={82}
              paddingAngle={2}
              strokeWidth={0}
            >
              {data.map((entry, index) => (
                <Cell
                  key={entry.category}
                  fill={colors[index % colors.length]}
                />
              ))}
            </Pie>
            <Tooltip content={<CategoryTooltip />} />
          </PieChart>
        </ResponsiveContainer>

        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <p className="text-[10px] font-medium tracking-wide text-slate-500 uppercase">
            Total
          </p>
          <p className="text-sm font-semibold text-slate-900">
            {formatCurrency(total)}
          </p>
        </div>
      </div>

      <ul className="w-full space-y-2.5">
        {data.map((entry, index) => {
          const percentage = total > 0 ? (entry.amount / total) * 100 : 0

          return (
            <li
              key={entry.category}
              className="flex items-center justify-between gap-3 text-sm"
            >
              <span className="flex min-w-0 items-center gap-2 text-slate-600">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: colors[index % colors.length] }}
                />
                <span className="truncate">{entry.category}</span>
              </span>
              <span className="shrink-0 text-xs font-medium text-slate-500">
                {percentage.toFixed(0)}%
              </span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default ExpensesByCategoryChart
