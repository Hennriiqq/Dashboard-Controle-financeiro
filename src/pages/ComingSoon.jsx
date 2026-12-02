import { Construction } from 'lucide-react'

function ComingSoon({ title }) {
  return (
    <section className="mx-auto w-full max-w-6xl">
      <div className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-surface p-8 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-surface-muted text-muted">
          <Construction size={22} />
        </span>
        <h2 className="mt-4 text-base font-semibold text-foreground">{title}</h2>
        <p className="mt-1 max-w-sm text-sm text-muted">
          Esta seção estará disponível em breve.
        </p>
      </div>
    </section>
  )
}

export default ComingSoon
