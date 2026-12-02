import { CalendarDays, Menu } from 'lucide-react'
import { user } from '../../data/user'

const monthLabel = new Intl.DateTimeFormat('pt-BR', {
  month: 'long',
  year: 'numeric',
}).format(new Date())
const period = monthLabel.charAt(0).toUpperCase() + monthLabel.slice(1)

function Header({ title, onOpenSidebar }) {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-slate-200 bg-white/80 px-4 backdrop-blur sm:px-6">
      <button
        type="button"
        onClick={onOpenSidebar}
        className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 lg:hidden"
        aria-label="Abrir menu"
      >
        <Menu size={20} />
      </button>

      <h1 className="truncate text-base font-semibold text-slate-900 sm:text-lg">
        {title}
      </h1>

      <div className="ml-auto flex items-center gap-3">
        <span className="hidden items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 sm:flex">
          <CalendarDays size={14} className="text-slate-400" />
          {period}
        </span>

        <div className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-700">
            {user.initials}
          </span>
          <span className="hidden text-sm font-medium text-slate-700 md:block">
            {user.shortName}
          </span>
        </div>
      </div>
    </header>
  )
}

export default Header
