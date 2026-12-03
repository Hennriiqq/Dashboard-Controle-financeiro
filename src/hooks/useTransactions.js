import { useEffect, useState } from 'react'
import { normalizeTransactions } from '../utils/transactions'

const STORAGE_KEY = 'dashboard-controle-financeiro:transactions:v2'
const LEGACY_STORAGE_KEY = 'dashboard-controle-financeiro:transactions:v1'

function loadTransactions() {
  try {
    window.localStorage.removeItem(LEGACY_STORAGE_KEY)

    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (!stored) return []

    return normalizeTransactions(JSON.parse(stored))
  } catch {
    return []
  }
}

export function useTransactions() {
  const [transactions, setTransactions] = useState(loadTransactions)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions))
    } catch {
      // Ignora falhas de armazenamento (modo privado ou cota excedida).
    }
  }, [transactions])

  return [transactions, setTransactions]
}
