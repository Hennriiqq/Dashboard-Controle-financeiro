import { Construction } from 'lucide-react'

function ComingSoon({ title }) {
  return (
    <section className="mx-auto w-full max-w-6xl">
      <div className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500">
          <Construction size={22} />
        </span>
        <h2 className="mt-4 text-base font-semibold text-slate-900">{title}</h2>
        <p className="mt-1 max-w-sm text-sm text-slate-500">
          Esta seção estará disponível em breve.
        </p>
      </div>
    </section>
  )
}

export default ComingSoon
