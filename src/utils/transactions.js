const DATE_KEY_PATTERN = /^\d{4}-\d{2}-\d{2}$/
const VALID_TYPES = new Set(['income', 'expense'])
const FALLBACK_CATEGORY = 'Outros'

function isValidDateKey(value) {
  if (typeof value !== 'string' || !DATE_KEY_PATTERN.test(value)) return false

  const [year, month, day] = value.split('-').map(Number)
  const date = new Date(year, month - 1, day)

  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  )
}

export function createTransactionId() {
  const uuid = globalThis.crypto?.randomUUID?.()

  if (uuid) return uuid

  return `tx-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
}

export function normalizeTransaction(value) {
  if (!value || typeof value !== 'object') return null

  const description =
    typeof value.description === 'string' ? value.description.trim() : ''
  const amount = Number(value.amount)
  const category =
    typeof value.category === 'string' && value.category.trim()
      ? value.category.trim()
      : FALLBACK_CATEGORY

  if (!description) return null
  if (!Number.isFinite(amount) || amount <= 0) return null
  if (!VALID_TYPES.has(value.type)) return null
  if (!isValidDateKey(value.date)) return null

  return {
    id:
      typeof value.id === 'string' && value.id.trim()
        ? value.id.trim()
        : createTransactionId(),
    description,
    amount,
    type: value.type,
    category,
    date: value.date,
  }
}

export function normalizeTransactions(value) {
  if (!Array.isArray(value)) return []

  return value.map(normalizeTransaction).filter(Boolean)
}

export function extractTransactionsFromBackup(value) {
  if (Array.isArray(value)) return normalizeTransactions(value)

  if (value && typeof value === 'object' && Array.isArray(value.transactions)) {
    return normalizeTransactions(value.transactions)
  }

  return []
}

export function buildBackup(transactions) {
  return {
    app: 'dashboard-controle-financeiro',
    version: 2,
    exportedAt: new Date().toISOString(),
    transactions,
  }
}
