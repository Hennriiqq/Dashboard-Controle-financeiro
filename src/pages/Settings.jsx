import { useRef, useState } from 'react'
import { Database, Download, Palette, Trash2, Upload } from 'lucide-react'
import ConfirmDialog from '../components/ui/ConfirmDialog'
import { useToast } from '../hooks/useToast'
import { extractTransactionsFromBackup } from '../utils/transactions'

const clearConfirmation = {
  title: 'Apagar todas as transações?',
  description:
    'Todos os lançamentos salvos neste navegador serão removidos. Esta ação não pode ser desfeita.',
  confirmLabel: 'Apagar tudo',
  tone: 'danger',
}

function Settings({
  transactionCount,
  theme,
  onChangeTheme,
  onClearTransactions,
  onExportTransactions,
  onImportTransactions,
}) {
  const [confirmAction, setConfirmAction] = useState(null)
  const [pendingImport, setPendingImport] = useState(null)
  const fileInputRef = useRef(null)
  const { notify } = useToast()

  const handleConfirm = () => {
    if (confirmAction === 'clear') onClearTransactions()

    if (confirmAction === 'import' && pendingImport) {
      onImportTransactions(pendingImport)
      setPendingImport(null)
    }

    setConfirmAction(null)
  }

  const handleImportFile = async (event) => {
    const file = event.target.files?.[0]
    event.target.value = ''

    if (!file) return

    try {
      const content = await file.text()
      const imported = extractTransactionsFromBackup(JSON.parse(content))

      if (imported.length === 0) {
        notify(
          'Nenhuma transação válida foi encontrada no arquivo escolhido.',
          'error',
        )
        return
      }

      setPendingImport(imported)
      setConfirmAction('import')
    } catch {
      notify(
        'Não foi possível ler o arquivo. Verifique se é um backup JSON válido.',
        'error',
      )
    }
  }

  const confirmation =
    confirmAction === 'clear'
      ? clearConfirmation
      : confirmAction === 'import' && pendingImport
        ? {
            title: 'Importar backup?',
            description: `${pendingImport.length} ${
              pendingImport.length === 1
                ? 'transação válida'
                : 'transações válidas'
            } substituirão todos os lançamentos salvos neste navegador.`,
            confirmLabel: 'Importar',
            tone: 'brand',
          }
        : null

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

        <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
          <button
            type="button"
            onClick={onExportTransactions}
            disabled={transactionCount === 0}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-surface px-4 py-2.5 text-sm font-semibold text-foreground transition hover:bg-surface-muted disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Download size={16} />
            Exportar backup
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-surface px-4 py-2.5 text-sm font-semibold text-foreground transition hover:bg-surface-muted"
          >
            <Upload size={16} />
            Importar backup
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

        <input
          ref={fileInputRef}
          type="file"
          accept="application/json,.json"
          className="sr-only"
          tabIndex={-1}
          onChange={handleImportFile}
        />

        <p className="mt-4 text-xs text-muted">
          Os dados ficam salvos apenas no localStorage deste navegador. Nada é
          enviado para servidores. A importação de um backup substitui os
          lançamentos atuais.
        </p>
      </div>

      {confirmation && (
        <ConfirmDialog
          title={confirmation.title}
          description={confirmation.description}
          confirmLabel={confirmation.confirmLabel}
          tone={confirmation.tone}
          onConfirm={handleConfirm}
          onClose={() => {
            setConfirmAction(null)
            setPendingImport(null)
          }}
        />
      )}
    </section>
  )
}

export default Settings
