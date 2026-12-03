import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { formatCompactCurrency, formatCurrency } from '../../utils/finance'

function CurrencyTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null

  return (
    <div className="rounded-xl border border-border bg-surface p-3 shadow-lg">
      <p className="text-xs font-semibold text-foreground">{label}</p>
      <div className="mt-2 space-y-1">
        {payload.map((item) => (
          <p
            key={item.dataKey}
            className="flex items-center justify-between gap-4 text-xs text-muted-foreground"
          >
            <span className="flex items-center gap-1.5">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              {item.name}
            </span>
            <span className="font-semibold text-foreground">
              {formatCurrency(item.value)}
            </span>
          </p>
        ))}
      </div>
    </div>
  )
}

function IncomeExpenseChart({ data }) {
  const summary = data
    .map(
      (item) =>
        `${item.month}: receitas ${formatCurrency(item.receitas)} e despesas ${formatCurrency(item.despesas)}`,
    )
    .join('; ')

  return (
    <div>
      <div className="mb-4 flex items-center gap-4 text-xs font-medium text-muted">
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-positive" />
          Receitas
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-negative" />
          Despesas
        </span>
      </div>

      <div
        className="h-64 w-full"
        role="img"
        aria-label={`Gráfico de barras com receitas e despesas por mês. ${summary}`}
      >
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 8, right: 4, left: -12, bottom: 0 }}
            barGap={4}
          >
            <CartesianGrid
              vertical={false}
              stroke="var(--border)"
              strokeDasharray="4 4"
            />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tick={{ fill: 'var(--muted)', fontSize: 12 }}
              dy={8}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              width={64}
              tick={{ fill: 'var(--muted)', fontSize: 11 }}
              tickFormatter={(value) => formatCompactCurrency(value)}
            />
            <Tooltip
              content={<CurrencyTooltip />}
              cursor={{ fill: 'var(--surface-muted)' }}
            />
            <Bar
              dataKey="receitas"
              name="Receitas"
              fill="var(--positive)"
              radius={[4, 4, 0, 0]}
              maxBarSize={28}
            />
            <Bar
              dataKey="despesas"
              name="Despesas"
              fill="var(--negative)"
              radius={[4, 4, 0, 0]}
              maxBarSize={28}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default IncomeExpenseChart
