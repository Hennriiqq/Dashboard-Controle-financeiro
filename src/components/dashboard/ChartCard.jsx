function ChartCard({ title, description, children }) {
  return (
    <article className="min-w-0 rounded-2xl border border-border bg-surface p-5 shadow-sm">
      <div>
        <h3 className="text-sm font-semibold text-foreground">{title}</h3>
        <p className="mt-1 text-xs text-muted">{description}</p>
      </div>
      <div className="mt-5">{children}</div>
    </article>
  )
}

export default ChartCard
