import { useState } from 'react'
import { Database, Palette, RotateCcw, Trash2 } from 'lucide-react'
import ConfirmDialog from '../components/ui/ConfirmDialog'

const confirmContent = {
  restore: {
    title: 'Restaurar dados de exemplo?',
    description:
      'As transações atuais serão substituídas pelos dados de exemplo do projeto.',
    confirmLabel: 'Restaurar',
    tone: 'brand',
  },
  clear: {
    title: 'Apagar todas as transações?',
    description:
      'Todos os lançamentos salvos neste navegador serão removidos. Esta ação não pode ser desfeita.',
    confirmLabel: 'Apagar tudo',
    tone: 'danger',
  },
}

function Settings({
  transactionCount,
  theme,
  onChangeTheme,
  onRestoreSampleData,
  onClearTransactions,
}) {
  const [confirmAction, setConfirmAction] = useState(null)

  const handleConfirm = () => {
    if (confirmAction === 'restore') onRestoreSampleData()
    if (confirmAction === 'clear') onClearTransactions()

    setConfirmAction(null)
  }

  const confirmation = confirmAction ? confirmContent[confirmAction] : null

  return (
    <section className="mx-auto w-full max-w-3xl space-y-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">
          Configurações
        </h2>
        <p className="mt-1 text-sm text-muted">
          Preferências e gerenciamento dos seus dados.
        </p>
      </div>

      <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface-muted text-muted-foreground">
            <Palette size={20} />
          </span>
          <div>
            <h3 className="text-sm font-semibold text-foreground">Aparência</h3>
            <p className="mt-1 text-xs text-muted">
              Escolha o tema da interface.
            </p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl bg-surface-muted p-1">
          <button
            type="button"
            onClick={() => onChangeTheme('dark')}
            aria-pressed={theme === 'dark'}
            className={`rounded-lg px-3 py-2 text-sm font-semibold transition ${
              theme === 'dark'
                ? 'bg-surface text-foreground shadow-sm'
                : 'text-muted hover:text-foreground'
            }`}
          >
            Escuro
          </button>
          <button
            type="button"
            onClick={() => onChangeTheme('light')}
            aria-pressed={theme === 'light'}
            className={`rounded-lg px-3 py-2 text-sm font-semibold transition ${
              theme === 'light'
                ? 'bg-surface text-foreground shadow-sm'
                : 'text-muted hover:text-foreground'
            }`}
          >
            Claro
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface-muted text-muted-foreground">
            <Database size={20} />
          </span>
          <div>
            <h3 className="text-sm font-semibold text-foreground">Dados</h3>
            <p className="mt-1 text-xs text-muted">
              {transactionCount}{' '}
              {transactionCount === 1
                ? 'transação armazenada'
                : 'transações armazenadas'}{' '}
              neste navegador.
            </p>
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
          <button
            type="button"
            onClick={() => setConfirmAction('restore')}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-surface px-4 py-2.5 text-sm font-semibold text-foreground transition hover:bg-surface-muted"
          >
            <RotateCcw size={16} />
            Restaurar dados de exemplo
          </button>
          <button
            type="button"
            onClick={() => setConfirmAction('clear')}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-negative/40 bg-negative-surface px-4 py-2.5 text-sm font-semibold text-negative transition hover:bg-negative-surface/70"
          >
            <Trash2 size={16} />
            Apagar todas as transações
          </button>
        </div>

        <p className="mt-4 text-xs text-muted">
          Os dados ficam salvos apenas no localStorage deste navegador. Nada é
          enviado para servidores.
        </p>
      </div>

      {confirmation && (
        <ConfirmDialog
          title={confirmation.title}
          description={confirmation.description}
          confirmLabel={confirmation.confirmLabel}
          tone={confirmation.tone}
          onConfirm={handleConfirm}
          onClose={() => setConfirmAction(null)}
        />
      )}
    </section>
  )
}

export default Settings
