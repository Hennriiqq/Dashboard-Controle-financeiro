const tones = {
  brand: 'bg-brand-50 text-brand-600',
  dark: 'bg-slate-900 text-white',
  danger: 'bg-rose-50 text-rose-600',
}

function SummaryCard({ title, value, description, icon: Icon, tone = 'brand' }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="mt-2 truncate text-2xl font-semibold tracking-tight text-slate-900">
            {value}
          </p>
        </div>
        <span
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${tones[tone]}`}
        >
          <Icon size={20} />
        </span>
      </div>
      <p className="mt-4 text-xs text-slate-500">{description}</p>
    </article>
  )
}

export default SummaryCard
