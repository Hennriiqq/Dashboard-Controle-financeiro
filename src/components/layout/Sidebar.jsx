import { useEffect, useRef } from 'react'
import { Wallet, X } from 'lucide-react'
import { navItems } from '../../data/navigation'
import { useMediaQuery } from '../../hooks/useMediaQuery'

function Sidebar({ activePage, open, onClose, onNavigate, returnFocusRef }) {
  const isDesktop = useMediaQuery('(min-width: 1024px)')
  const closeButtonRef = useRef(null)
  const wasOpenRef = useRef(false)
  const isHidden = !isDesktop && !open

  useEffect(() => {
    if (!isDesktop && open) {
      wasOpenRef.current = true
      closeButtonRef.current?.focus()
      return
    }

    if (!isDesktop && !open && wasOpenRef.current) {
      wasOpenRef.current = false
      returnFocusRef?.current?.focus()
    }
  }, [isDesktop, open, returnFocusRef])

  return (
    <>
      <div
        className={`fixed inset-0 z-30 bg-brand-950/60 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 shrink-0 flex-col border-r border-border bg-surface transition-transform duration-300 lg:static lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
        aria-label="Menu principal"
        inert={isHidden}
      >
        <div className="flex h-16 items-center justify-between border-b border-border px-4">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white shadow-sm">
              <Wallet size={18} />
            </span>
            <div>
              <p className="text-sm font-semibold text-foreground">Finanças</p>
              <p className="text-xs text-muted">Controle pessoal</p>
            </div>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-muted transition hover:bg-surface-muted hover:text-foreground lg:hidden"
            aria-label="Fechar menu"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {navItems.map(({ id, label, icon: Icon }) => {
            const active = id === activePage

            return (
              <button
                key={id}
                type="button"
                onClick={() => onNavigate(id)}
                aria-current={active ? 'page' : undefined}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                  active
                    ? 'bg-positive-surface text-positive'
                    : 'text-muted-foreground hover:bg-surface-muted hover:text-foreground'
                }`}
              >
                <Icon
                  size={18}
                  className={active ? 'text-positive' : 'text-muted'}
                />
                {label}
              </button>
            )
          })}
        </nav>

        <div className="border-t border-border p-3">
          <p className="rounded-lg bg-surface-muted px-3 py-2 text-xs leading-relaxed text-muted">
            Seus dados financeiros ficam salvos apenas neste navegador.
          </p>
        </div>
      </aside>
    </>
  )
}

export default Sidebar
