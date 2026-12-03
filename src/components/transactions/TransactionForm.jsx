import { useId, useState } from 'react'
import { getCategoriesByType, getDefaultCategory } from '../../data/categories'
import { getTodayKey } from '../../utils/date'

const inputClass =
  'mt-1 w-full rounded-xl border border-border bg-surface px-3 py-2.5 text-sm text-foreground shadow-sm outline-none transition placeholder:text-muted focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20'
const errorClass =
  'border-negative/60 focus:border-negative focus:ring-negative/20'

function TransactionForm({
  transaction,
  defaultType = 'expense',
  onSubmit,
  onCancel,
}) {
  const formId = useId()
  const typeGroupId = `${formId}-type`
  const [description, setDescription] = useState(transaction?.description ?? '')
  const [amount, setAmount] = useState(
    transaction ? String(transaction.amount) : '',
  )
  const [type, setType] = useState(transaction?.type ?? defaultType)
  const [category, setCategory] = useState(
    transaction?.category ??
      getDefaultCategory(transaction?.type ?? defaultType),
  )
  const [date, setDate] = useState(() => transaction?.date ?? getTodayKey())
  const [errors, setErrors] = useState({})

  const typeCategories = getCategoriesByType(type)
  const availableCategories = typeCategories.includes(category)
    ? typeCategories
    : [...typeCategories, category]

  const handleTypeChange = (nextType) => {
    setType(nextType)

    const nextCategories = getCategoriesByType(nextType)
    setCategory((current) =>
      nextCategories.includes(current) ? current : getDefaultCategory(nextType),
    )
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const nextErrors = {}
    const parsedAmount = Number(amount)

    if (!description.trim()) {
      nextErrors.description = 'Informe uma descrição.'
    }

    if (!amount || Number.isNaN(parsedAmount) || parsedAmount <= 0) {
      nextErrors.amount = 'Informe um valor maior que zero.'
    }

    if (!date) {
      nextErrors.date = 'Informe uma data.'
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    onSubmit({
      description: description.trim(),
      amount: parsedAmount,
      type,
      category,
      date,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div>
        <span id={typeGroupId} className="text-sm font-medium text-foreground">
          Tipo
        </span>
        <div
          role="group"
          aria-labelledby={typeGroupId}
          className="mt-1 grid grid-cols-2 gap-2 rounded-xl bg-surface-muted p-1"
        >
          <button
            type="button"
            onClick={() => handleTypeChange('income')}
            aria-pressed={type === 'income'}
            className={`rounded-lg px-3 py-2 text-sm font-semibold transition ${
              type === 'income'
                ? 'bg-surface text-positive shadow-sm'
                : 'text-muted hover:text-foreground'
            }`}
          >
            Receita
          </button>
          <button
            type="button"
            onClick={() => handleTypeChange('expense')}
            aria-pressed={type === 'expense'}
            className={`rounded-lg px-3 py-2 text-sm font-semibold transition ${
              type === 'expense'
                ? 'bg-surface text-negative shadow-sm'
                : 'text-muted hover:text-foreground'
            }`}
          >
            Despesa
          </button>
        </div>
      </div>

      <div>
        <label
          htmlFor={`${formId}-description`}
          className="text-sm font-medium text-foreground"
        >
          Descrição
        </label>
        <input
          id={`${formId}-description`}
          type="text"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Ex.: Supermercado"
          autoFocus
          aria-invalid={Boolean(errors.description)}
          className={`${inputClass} ${errors.description ? errorClass : ''}`}
        />
        {errors.description && (
          <p className="mt-1 text-xs text-negative">{errors.description}</p>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`${formId}-amount`}
            className="text-sm font-medium text-foreground"
          >
            Valor (R$)
          </label>
          <input
            id={`${formId}-amount`}
            type="number"
            min="0.01"
            step="0.01"
            inputMode="decimal"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            placeholder="0,00"
            aria-invalid={Boolean(errors.amount)}
            className={`${inputClass} ${errors.amount ? errorClass : ''}`}
          />
          {errors.amount && (
            <p className="mt-1 text-xs text-negative">{errors.amount}</p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${formId}-category`}
            className="text-sm font-medium text-foreground"
          >
            Categoria
          </label>
          <select
            id={`${formId}-category`}
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className={inputClass}
          >
            {availableCategories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor={`${formId}-date`}
          className="text-sm font-medium text-foreground"
        >
          Data
        </label>
        <input
          id={`${formId}-date`}
          type="date"
          value={date}
          onChange={(event) => setDate(event.target.value)}
          aria-invalid={Boolean(errors.date)}
          className={`${inputClass} ${errors.date ? errorClass : ''}`}
        />
        {errors.date && (
          <p className="mt-1 text-xs text-negative">{errors.date}</p>
        )}
      </div>

      <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-xl border border-border bg-surface px-4 py-2.5 text-sm font-semibold text-foreground transition hover:bg-surface-muted"
        >
          Cancelar
        </button>
        <button
          type="submit"
          className="rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700"
        >
          {transaction ? 'Salvar alterações' : 'Adicionar transação'}
        </button>
      </div>
    </form>
  )
}

export default TransactionForm
