import { useState } from 'react'
import {
  ArrowDownRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pencil,
  Plus,
  ReceiptText,
  RotateCcw,
  Search,
  Trash2,
} from 'lucide-react'
import TransactionModal from '../components/transactions/TransactionModal'
import ConfirmDialog from '../components/ui/ConfirmDialog'
import { categories } from '../data/categories'
import { formatDate, formatMonthLabel } from '../utils/date'
import { formatCurrency } from '../utils/finance'

const PAGE_SIZE = 10

const fieldClass =
  'mt-1 w-full rounded-xl border border-border bg-surface px-3 py-2.5 text-sm text-foreground shadow-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20'

function createInitialFilters() {
  return {
    search: '',
    type: 'all',
    category: 'all',
    month: '',
  }
}

function Transactions({ transactions, onAdd, onUpdate, onDelete }) {
  const [modalOpen, setModalOpen] = useState(false)
  const [editingTransaction, setEditingTransaction] = useState(null)
  const [deletingTransaction, setDeletingTransaction] = useState(null)
  const [filters, setFilters] = useState(createInitialFilters)
  const [page, setPage] = useState(1)

  const updateFilter = (key, value) => {
    setFilters((current) => ({ ...current, [key]: value }))
    setPage(1)
  }

  const resetFilters = () => {
    setFilters(createInitialFilters())
    setPage(1)
  }

  const normalizedSearch = filters.search.trim().toLowerCase()
  const filteredTransactions = transactions.filter((transaction) => {
    if (filters.month && !transaction.date.startsWith(filters.month)) {
      return false
    }

    if (filters.type !== 'all' && transaction.type !== filters.type) {
      return false
    }

    if (
      filters.category !== 'all' &&
      transaction.category !== filters.category
    ) {
      return false
    }

    if (
      normalizedSearch &&
      !transaction.description.toLowerCase().includes(normalizedSearch)
    ) {
      return false
    }

    return true
  })

  const sortedTransactions = [...filteredTransactions].sort((a, b) =>
    b.date.localeCompare(a.date),
  )

  const hasActiveFilters =
    filters.search !== '' ||
    filters.type !== 'all' ||
    filters.category !== 'all' ||
    filters.month !== ''

  const monthOptions = [
    ...new Set(transactions.map((item) => item.date.slice(0, 7))),
  ]
    .filter(Boolean)
    .sort()
    .reverse()

  const totalPages = Math.max(
    1,
    Math.ceil(sortedTransactions.length / PAGE_SIZE),
  )
  const currentPage = Math.min(page, totalPages)
  const startIndex = (currentPage - 1) * PAGE_SIZE
  const paginatedTransactions = sortedTransactions.slice(
    startIndex,
    startIndex + PAGE_SIZE,
  )

  const openNewTransaction = () => {
    setEditingTransaction(null)
    setModalOpen(true)
  }

  const openEditTransaction = (transaction) => {
    setEditingTransaction(transaction)
    setModalOpen(true)
  }

  const closeModal = () => {
    setModalOpen(false)
    setEditingTransaction(null)
  }

  const handleSubmit = (data) => {
    if (editingTransaction) {
      onUpdate(editingTransaction.id, data)
    } else {
      onAdd(data)
    }

    closeModal()
  }

  const handleDelete = (transaction) => {
    setDeletingTransaction(transaction)
  }

  const confirmDelete = () => {
    if (deletingTransaction) {
      onDelete(deletingTransaction.id)

      const remaining = Math.max(0, sortedTransactions.length - 1)
      const lastPage = Math.max(1, Math.ceil(remaining / PAGE_SIZE))
      setPage((current) => Math.min(current, lastPage))
    }

    setDeletingTransaction(null)
  }

  return (
    <section className="mx-auto w-full max-w-6xl space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            Transações
          </h2>
          <p className="mt-1 text-sm text-muted">
            Gerencie suas receitas e despesas.
          </p>
        </div>
        <button
          type="button"
          onClick={openNewTransaction}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
        >
          <Plus size={18} />
          Nova transação
        </button>
      </div>

      {transactions.length > 0 && (
        <div className="rounded-2xl border border-border bg-surface p-4 shadow-sm">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label
                htmlFor="filter-search"
                className="text-xs font-medium text-muted-foreground"
              >
                Buscar
              </label>
              <div className="relative mt-1">
                <Search
                  size={16}
                  className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted"
                />
                <input
                  id="filter-search"
                  type="search"
                  value={filters.search}
                  onChange={(event) =>
                    updateFilter('search', event.target.value)
                  }
                  placeholder="Descrição..."
                  className="w-full rounded-xl border border-border bg-surface py-2.5 pr-3 pl-9 text-sm text-foreground shadow-sm outline-none transition placeholder:text-muted focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="filter-type"
                className="text-xs font-medium text-muted-foreground"
              >
                Tipo
              </label>
              <select
                id="filter-type"
                value={filters.type}
                onChange={(event) => updateFilter('type', event.target.value)}
                className={fieldClass}
              >
                <option value="all">Todos</option>
                <option value="income">Receitas</option>
                <option value="expense">Despesas</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="filter-category"
                className="text-xs font-medium text-muted-foreground"
              >
                Categoria
              </label>
              <select
                id="filter-category"
                value={filters.category}
                onChange={(event) =>
                  updateFilter('category', event.target.value)
                }
                className={fieldClass}
              >
                <option value="all">Todas</option>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="filter-month"
                className="text-xs font-medium text-muted-foreground"
              >
                Mês
              </label>
              <select
                id="filter-month"
                value={filters.month}
                onChange={(event) => updateFilter('month', event.target.value)}
                className={fieldClass}
              >
                <option value="">Todos os meses</option>
                {monthOptions.map((month) => (
                  <option key={month} value={month}>
                    {formatMonthLabel(month)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
            <p className="text-xs text-muted">
              {filteredTransactions.length} de {transactions.length} transações
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-medium text-muted-foreground transition hover:bg-surface-muted hover:text-foreground"
              >
                <RotateCcw size={14} />
                Limpar filtros
              </button>
            )}
          </div>
        </div>
      )}

      <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
        {transactions.length === 0 && (
          <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-surface-muted text-muted">
              <ReceiptText size={22} />
            </span>
            <h3 className="mt-4 text-base font-semibold text-foreground">
              Nenhuma transação registrada
            </h3>
            <p className="mt-1 max-w-sm text-sm text-muted">
              Adicione sua primeira receita ou despesa para começar.
            </p>
            <button
              type="button"
              onClick={openNewTransaction}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700"
            >
              <Plus size={18} />
              Nova transação
            </button>
          </div>
        )}

        {transactions.length > 0 && sortedTransactions.length === 0 && (
          <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-surface-muted text-muted">
              <Search size={22} />
            </span>
            <h3 className="mt-4 text-base font-semibold text-foreground">
              Nenhuma transação encontrada
            </h3>
            <p className="mt-1 max-w-sm text-sm text-muted">
              Ajuste os filtros ou limpe tudo para ver todas as transações.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2.5 text-sm font-semibold text-foreground transition hover:bg-surface-muted"
            >
              <RotateCcw size={16} />
              Limpar filtros
            </button>
          </div>
        )}

        {sortedTransactions.length > 0 && (
          <>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-border text-sm">
                <thead className="bg-surface-muted text-left text-xs font-semibold tracking-wide text-muted uppercase">
                  <tr>
                    <th scope="col" className="px-5 py-3">
                      Descrição
                    </th>
                    <th scope="col" className="hidden px-5 py-3 sm:table-cell">
                      Categoria
                    </th>
                    <th scope="col" className="hidden px-5 py-3 sm:table-cell">
                      Data
                    </th>
                    <th scope="col" className="px-5 py-3 text-right">
                      Valor
                    </th>
                    <th scope="col" className="px-5 py-3 text-right">
                      Ações
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {paginatedTransactions.map((transaction) => {
                    const isIncome = transaction.type === 'income'

                    return (
                      <tr
                        key={transaction.id}
                        className="transition hover:bg-surface-muted/70"
                      >
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <span
                              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                                isIncome
                                  ? 'bg-positive-surface text-positive'
                                  : 'bg-negative-surface text-negative'
                              }`}
                            >
                              {isIncome ? (
                                <ArrowUpRight size={16} />
                              ) : (
                                <ArrowDownRight size={16} />
                              )}
                            </span>
                            <div className="min-w-0">
                              <p className="font-medium text-foreground">
                                {transaction.description}
                              </p>
                              <p className="mt-0.5 text-xs text-muted sm:hidden">
                                {transaction.category} ·{' '}
                                {formatDate(transaction.date)}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="hidden px-5 py-4 sm:table-cell">
                          <span className="inline-flex rounded-full bg-surface-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">
                            {transaction.category}
                          </span>
                        </td>
                        <td className="hidden px-5 py-4 whitespace-nowrap text-muted-foreground sm:table-cell">
                          {formatDate(transaction.date)}
                        </td>
                        <td
                          className={`px-5 py-4 text-right font-semibold whitespace-nowrap ${
                            isIncome ? 'text-positive' : 'text-negative'
                          }`}
                        >
                          {isIncome ? '+' : '-'}{' '}
                          {formatCurrency(transaction.amount)}
                        </td>
                        <td className="px-5 py-4">
                          <div className="flex justify-end gap-1">
                            <button
                              type="button"
                              onClick={() => openEditTransaction(transaction)}
                              className="rounded-lg p-2 text-muted transition hover:bg-surface-muted hover:text-foreground"
                              aria-label={`Editar ${transaction.description}`}
                            >
                              <Pencil size={16} />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDelete(transaction)}
                              className="rounded-lg p-2 text-muted transition hover:bg-negative-surface hover:text-negative"
                              aria-label={`Excluir ${transaction.description}`}
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

            {totalPages > 1 && (
              <div className="flex flex-col gap-3 border-t border-border px-5 py-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-muted">
                  Mostrando {startIndex + 1}–
                  {Math.min(startIndex + PAGE_SIZE, sortedTransactions.length)}{' '}
                  de {sortedTransactions.length} transações
                </p>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setPage((current) => Math.max(1, current - 1))
                    }
                    disabled={currentPage === 1}
                    className="inline-flex items-center gap-1 rounded-lg border border-border px-3 py-1.5 text-xs font-semibold text-foreground transition hover:bg-surface-muted disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ChevronLeft size={14} />
                    Anterior
                  </button>

                  <span className="text-xs font-medium text-muted-foreground">
                    Página {currentPage} de {totalPages}
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      setPage((current) => Math.min(totalPages, current + 1))
                    }
                    disabled={currentPage === totalPages}
                    className="inline-flex items-center gap-1 rounded-lg border border-border px-3 py-1.5 text-xs font-semibold text-foreground transition hover:bg-surface-muted disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Próxima
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {modalOpen && (
        <TransactionModal
          transaction={editingTransaction}
          onClose={closeModal}
          onSubmit={handleSubmit}
        />
      )}

      {deletingTransaction && (
        <ConfirmDialog
          title="Excluir transação?"
          description={`A transação "${deletingTransaction.description}" será removida permanentemente.`}
          confirmLabel="Excluir"
          onConfirm={confirmDelete}
          onClose={() => setDeletingTransaction(null)}
        />
      )}
    </section>
  )
}

export default Transactions
