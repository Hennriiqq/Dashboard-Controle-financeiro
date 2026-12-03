import { useState } from 'react'
import { Pencil } from 'lucide-react'
import { formatDate } from '../../utils/date'
import { formatCurrency } from '../../utils/finance'
import TransactionForm from '../transactions/TransactionForm'
import Modal from '../ui/Modal'

function ManageTransactionsModal({
  type,
  monthLabel,
  transactions,
  onUpdate,
  onClose,
}) {
  const [editingTransaction, setEditingTransaction] = useState(null)
  const isIncome = type === 'income'
  const total = transactions.reduce(
    (sum, transaction) => sum + transaction.amount,
    0,
  )

  const handleSubmit = (data) => {
    onUpdate(editingTransaction.id, data)
    setEditingTransaction(null)
  }

  return (
    <Modal
      title={
        editingTransaction
          ? 'Editar transação'
          : isIncome
            ? 'Editar receitas'
            : 'Editar despesas'
      }
      description={
        editingTransaction
          ? 'Atualize os dados do lançamento selecionado.'
          : `Lançamentos de ${isIncome ? 'receita' : 'despesa'} em ${monthLabel}.`
      }
      onClose={onClose}
    >
      {editingTransaction ? (
        <TransactionForm
          transaction={editingTransaction}
          onSubmit={handleSubmit}
          onCancel={() => setEditingTransaction(null)}
        />
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between rounded-xl bg-surface-muted px-4 py-3">
            <span className="text-xs font-medium text-muted">Total do mês</span>
            <span
              className={`text-sm font-semibold ${
                isIncome ? 'text-positive' : 'text-negative'
              }`}
            >
              {formatCurrency(total)}
            </span>
          </div>

          {transactions.length === 0 ? (
            <p className="rounded-xl border border-dashed border-border px-4 py-10 text-center text-sm text-muted">
              Nenhum lançamento de {isIncome ? 'receita' : 'despesa'} em{' '}
              {monthLabel}.
            </p>
          ) : (
            <ul className="max-h-80 space-y-2 overflow-y-auto pr-1">
              {transactions.map((transaction) => (
                <li
                  key={transaction.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-border px-4 py-3"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-foreground">
                      {transaction.description}
                    </p>
                    <p className="mt-0.5 text-xs text-muted">
                      {transaction.category} · {formatDate(transaction.date)}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <span
                      className={`text-sm font-semibold ${
                        isIncome ? 'text-positive' : 'text-negative'
                      }`}
                    >
                      {formatCurrency(transaction.amount)}
                    </span>
                    <button
                      type="button"
                      onClick={() => setEditingTransaction(transaction)}
                      className="rounded-lg p-2 text-muted transition hover:bg-surface-muted hover:text-foreground"
                      aria-label={`Editar ${transaction.description}`}
                    >
                      <Pencil size={16} />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </Modal>
  )
}

export default ManageTransactionsModal
