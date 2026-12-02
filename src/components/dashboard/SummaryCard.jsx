const tones = {
  brand: 'bg-positive-surface text-positive',
  dark: 'bg-brand-600 text-white',
  danger: 'bg-negative-surface text-negative',
}

function SummaryCard({ title, value, description, icon: Icon, tone = 'brand' }) {
  return (
    <article className="rounded-2xl border border-border bg-surface p-5 shadow-sm transition hover:shadow-md">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-sm font-medium text-muted">{title}</p>
          <p className="mt-2 truncate text-2xl font-semibold tracking-tight text-foreground">
            {value}
          </p>
        </div>
        <span
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${tones[tone]}`}
        >
          <Icon size={20} />
        </span>
      </div>
      <p className="mt-4 text-xs text-muted">{description}</p>
    </article>
  )
}

export default SummaryCard
