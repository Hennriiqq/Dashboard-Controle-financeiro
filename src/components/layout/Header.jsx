import { CalendarDays, Menu, Moon, Sun } from 'lucide-react'
import { user } from '../../data/user'

const monthLabel = new Intl.DateTimeFormat('pt-BR', {
  month: 'long',
  year: 'numeric',
}).format(new Date())
const period = monthLabel.charAt(0).toUpperCase() + monthLabel.slice(1)

function Header({ title, onOpenSidebar, theme, onToggleTheme }) {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-border bg-surface/80 px-4 backdrop-blur sm:px-6">
      <button
        type="button"
        onClick={onOpenSidebar}
        className="rounded-lg p-2 text-muted-foreground transition hover:bg-surface-muted hover:text-foreground lg:hidden"
        aria-label="Abrir menu"
      >
        <Menu size={20} />
      </button>

      <h1 className="truncate text-base font-semibold text-foreground sm:text-lg">
        {title}
      </h1>

      <div className="ml-auto flex items-center gap-3">
        <span className="hidden items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-medium text-muted-foreground sm:flex">
          <CalendarDays size={14} className="text-muted" />
          {period}
        </span>

        <button
          type="button"
          onClick={onToggleTheme}
          className="rounded-lg p-2 text-muted transition hover:bg-surface-muted hover:text-foreground"
          aria-label={
            theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro'
          }
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        <div className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-positive-surface text-xs font-semibold text-positive">
            {user.initials}
          </span>
          <span className="hidden text-sm font-medium text-foreground md:block">
            {user.shortName}
          </span>
        </div>
      </div>
    </header>
  )
}

export default Header
