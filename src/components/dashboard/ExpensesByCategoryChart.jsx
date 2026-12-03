import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { formatCurrency } from '../../utils/finance'

const colors = [
  '#a855f7',
  '#2de2c5',
  '#f9a8d4',
  '#c084fc',
  '#22d3ee',
  '#f472b6',
  '#8b5cf6',
  '#5eead4',
  '#e879f9',
  '#67e8f9',
]

function CategoryTooltip({ active, payload }) {
  if (!active || !payload?.length) return null

  const item = payload[0]

  return (
    <div className="rounded-xl border border-border bg-surface px-3 py-2 shadow-lg">
      <p className="text-xs font-medium text-muted">{item.name}</p>
      <p className="text-sm font-semibold text-foreground">
        {formatCurrency(item.value)}
      </p>
    </div>
  )
}

function ExpensesByCategoryChart({ data, total }) {
  if (data.length === 0) {
    return (
      <div className="flex h-52 items-center justify-center text-sm text-muted">
        Nenhuma despesa registrada no período selecionado.
      </div>
    )
  }

  const summary = data
    .map((entry) => `${entry.category}: ${formatCurrency(entry.amount)}`)
    .join('; ')

  return (
    <div className="flex flex-col items-center gap-6 sm:flex-row">
      <div
        className="relative h-52 w-52 shrink-0"
        role="img"
        aria-label={`Gráfico de despesas por categoria. ${summary}`}
      >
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
          <p className="text-[10px] font-medium tracking-wide text-muted uppercase">
            Total
          </p>
          <p className="text-sm font-semibold text-foreground">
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
              <span className="flex min-w-0 items-center gap-2 text-muted-foreground">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: colors[index % colors.length] }}
                />
                <span className="truncate">{entry.category}</span>
              </span>
              <span className="shrink-0 text-xs font-medium text-muted">
                <span className="sr-only">
                  {formatCurrency(entry.amount)} —{' '}
                </span>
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
