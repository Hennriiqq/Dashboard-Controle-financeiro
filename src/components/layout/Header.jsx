import { Menu, Moon, Sun } from 'lucide-react'

function Header({ title, onOpenSidebar, theme, onToggleTheme, menuButtonRef }) {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-border bg-surface/80 px-4 backdrop-blur sm:px-6">
      <button
        ref={menuButtonRef}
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
      </div>
    </header>
  )
}

export default Header
