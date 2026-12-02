import Modal from './Modal'

function ConfirmDialog({
  title,
  description,
  confirmLabel = 'Confirmar',
  tone = 'danger',
  onConfirm,
  onClose,
}) {
  const confirmClass =
    tone === 'brand'
      ? 'bg-brand-600 hover:bg-brand-700'
      : 'bg-rose-600 hover:bg-rose-700'

  return (
    <Modal title={title} description={description} onClose={onClose}>
      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onClose}
          className="rounded-xl border border-border bg-surface px-4 py-2.5 text-sm font-semibold text-foreground transition hover:bg-surface-muted"
        >
          Cancelar
        </button>
        <button
          type="button"
          onClick={onConfirm}
          className={`rounded-xl px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition ${confirmClass}`}
        >
          {confirmLabel}
        </button>
      </div>
    </Modal>
  )
}

export default ConfirmDialog
