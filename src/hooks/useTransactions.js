import { useEffect, useState } from 'react'

const STORAGE_KEY = 'dashboard-controle-financeiro:transactions:v2'

function loadTransactions() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (!stored) return []

    const parsed = JSON.parse(stored)
    return Array.isArray(parsed) ? parsed : []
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
