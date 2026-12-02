import { useState } from 'react'
import {
  ArrowDownRight,
  ArrowUpRight,
  Pencil,
  Plus,
  ReceiptText,
  RotateCcw,
  Search,
  Trash2,
} from 'lucide-react'
import TransactionModal from '../components/transactions/TransactionModal'
import { categories } from '../data/categories'
import { currentMonth } from '../data/transactions'
import { formatDate } from '../utils/date'
import { formatCurrency } from '../utils/finance'

const fieldClass =
  'mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20'

const initialFilters = {
  search: '',
  type: 'all',
  category: 'all',
  month: currentMonth,
}

function Transactions({ transactions, onAdd, onUpdate, onDelete }) {
  const [modalOpen, setModalOpen] = useState(false)
  const [editingTransaction, setEditingTransaction] = useState(null)
  const [filters, setFilters] = useState(initialFilters)

  const updateFilter = (key, value) => {
    setFilters((current) => ({ ...current, [key]: value }))
  }

  const resetFilters = () => setFilters(initialFilters)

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
    filters.month !== currentMonth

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
    const confirmed = window.confirm(
      `Excluir a transação "${transaction.description}"?`,
    )

    if (confirmed) onDelete(transaction.id)
  }

  return (
    <section className="mx-auto w-full max-w-6xl space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
            Transações
          </h2>
          <p className="mt-1 text-sm text-slate-500">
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
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label
                htmlFor="filter-search"
                className="text-xs font-medium text-slate-600"
              >
                Buscar
              </label>
              <div className="relative mt-1">
                <Search
                  size={16}
                  className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-slate-400"
                />
                <input
                  id="filter-search"
                  type="search"
                  value={filters.search}
                  onChange={(event) =>
                    updateFilter('search', event.target.value)
                  }
                  placeholder="Descrição..."
                  className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pr-3 pl-9 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="filter-type"
                className="text-xs font-medium text-slate-600"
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
                className="text-xs font-medium text-slate-600"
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
                className="text-xs font-medium text-slate-600"
              >
                Mês
              </label>
              <input
                id="filter-month"
                type="month"
                value={filters.month}
                onChange={(event) => updateFilter('month', event.target.value)}
                className={fieldClass}
              />
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
            <p className="text-xs text-slate-500">
              {filteredTransactions.length} de {transactions.length} transações
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
              >
                <RotateCcw size={14} />
                Limpar filtros
              </button>
            )}
          </div>
        </div>
      )}

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {transactions.length === 0 && (
          <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500">
              <ReceiptText size={22} />
            </span>
            <h3 className="mt-4 text-base font-semibold text-slate-900">
              Nenhuma transação registrada
            </h3>
            <p className="mt-1 max-w-sm text-sm text-slate-500">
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
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500">
              <Search size={22} />
            </span>
            <h3 className="mt-4 text-base font-semibold text-slate-900">
              Nenhuma transação encontrada
            </h3>
            <p className="mt-1 max-w-sm text-sm text-slate-500">
              Ajuste os filtros ou limpe tudo para ver todas as transações.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <RotateCcw size={16} />
              Limpar filtros
            </button>
          </div>
        )}

        {sortedTransactions.length > 0 && (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-sm">
              <thead className="bg-slate-50 text-left text-xs font-semibold tracking-wide text-slate-500 uppercase">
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
              <tbody className="divide-y divide-slate-100">
                {sortedTransactions.map((transaction) => {
                  const isIncome = transaction.type === 'income'

                  return (
                    <tr
                      key={transaction.id}
                      className="transition hover:bg-slate-50/70"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <span
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                              isIncome
                                ? 'bg-brand-50 text-brand-600'
                                : 'bg-rose-50 text-rose-600'
                            }`}
                          >
                            {isIncome ? (
                              <ArrowUpRight size={16} />
                            ) : (
                              <ArrowDownRight size={16} />
                            )}
                          </span>
                          <div className="min-w-0">
                            <p className="font-medium text-slate-900">
                              {transaction.description}
                            </p>
                            <p className="mt-0.5 text-xs text-slate-500 sm:hidden">
                              {transaction.category} ·{' '}
                              {formatDate(transaction.date)}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="hidden px-5 py-4 sm:table-cell">
                        <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                          {transaction.category}
                        </span>
                      </td>
                      <td className="hidden px-5 py-4 whitespace-nowrap text-slate-600 sm:table-cell">
                        {formatDate(transaction.date)}
                      </td>
                      <td
                        className={`px-5 py-4 text-right font-semibold whitespace-nowrap ${
                          isIncome ? 'text-brand-600' : 'text-rose-600'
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
                            className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                            aria-label={`Editar ${transaction.description}`}
                          >
                            <Pencil size={16} />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(transaction)}
                            className="rounded-lg p-2 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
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
        )}
      </div>

      {modalOpen && (
        <TransactionModal
          transaction={editingTransaction}
          onClose={closeModal}
          onSubmit={handleSubmit}
        />
      )}
    </section>
  )
}

export default Transactions
