import { useEffect, useRef, useState } from 'react'
import { navItems } from '../../data/navigation'
import { useHashPage } from '../../hooks/useHashPage'
import { useTheme } from '../../hooks/useTheme'
import { useToast } from '../../hooks/useToast'
import { useTransactions } from '../../hooks/useTransactions'
import Categories from '../../pages/Categories'
import Dashboard from '../../pages/Dashboard'
import Reports from '../../pages/Reports'
import Settings from '../../pages/Settings'
import Transactions from '../../pages/Transactions'
import { getCurrentMonthKey, getTodayKey } from '../../utils/date'
import { buildBackup, createTransactionId } from '../../utils/transactions'
import Header from './Header'
import Sidebar from './Sidebar'

function AppLayout() {
  const [activePage, navigate] = useHashPage()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [selectedMonth, setSelectedMonth] = useState(() => getCurrentMonthKey())
  const [transactions, setTransactions] = useTransactions()
  const { theme, setTheme, toggleTheme } = useTheme()
  const { notify } = useToast()
  const menuButtonRef = useRef(null)

  useEffect(() => {
    if (!sidebarOpen) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setSidebarOpen(false)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [sidebarOpen])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [activePage])

  const currentPage =
    navItems.find((item) => item.id === activePage) ?? navItems[0]

  const handleNavigate = (id) => {
    navigate(id)
    setSidebarOpen(false)
  }

  const handleAddTransaction = (data) => {
    const newTransaction = { ...data, id: createTransactionId() }
    setTransactions((current) => [newTransaction, ...current])
    notify('Transação adicionada com sucesso.')
  }

  const handleUpdateTransaction = (id, data) => {
    setTransactions((current) =>
      current.map((transaction) =>
        transaction.id === id ? { ...transaction, ...data } : transaction,
      ),
    )
    notify('Transação atualizada com sucesso.')
  }

  const handleDeleteTransaction = (id) => {
    setTransactions((current) =>
      current.filter((transaction) => transaction.id !== id),
    )
    notify('Transação excluída.', 'info')
  }

  const handleClearTransactions = () => {
    setTransactions([])
    notify('Todas as transações foram apagadas.', 'info')
  }

  const handleExportTransactions = () => {
    try {
      const backup = buildBackup(transactions)
      const blob = new Blob([JSON.stringify(backup, null, 2)], {
        type: 'application/json',
      })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')

      link.href = url
      link.download = `financas-${getTodayKey()}.json`
      document.body.appendChild(link)
      link.click()
      link.remove()
      URL.revokeObjectURL(url)

      notify('Backup exportado com sucesso.')
    } catch {
      notify('Não foi possível exportar o backup.', 'error')
    }
  }

  const handleImportTransactions = (imported) => {
    setTransactions(imported)
    notify(
      `${imported.length} ${
        imported.length === 1 ? 'transação importada' : 'transações importadas'
      } com sucesso.`,
    )
  }

  return (
    <div className="flex min-h-screen bg-background">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-brand-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Pular para o conteúdo
      </a>

      <Sidebar
        activePage={activePage}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onNavigate={handleNavigate}
        returnFocusRef={menuButtonRef}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          title={currentPage.label}
          onOpenSidebar={() => setSidebarOpen(true)}
          theme={theme}
          onToggleTheme={toggleTheme}
          menuButtonRef={menuButtonRef}
        />

        <main
          id="main-content"
          tabIndex={-1}
          className="flex-1 px-4 py-6 sm:px-6 lg:px-8"
        >
          {activePage === 'overview' && (
            <Dashboard
              transactions={transactions}
              selectedMonth={selectedMonth}
              onMonthChange={setSelectedMonth}
              onAddTransaction={handleAddTransaction}
              onUpdateTransaction={handleUpdateTransaction}
            />
          )}

          {activePage === 'transactions' && (
            <Transactions
              transactions={transactions}
              onAdd={handleAddTransaction}
              onUpdate={handleUpdateTransaction}
              onDelete={handleDeleteTransaction}
            />
          )}

          {activePage === 'categories' && (
            <Categories
              transactions={transactions}
              selectedMonth={selectedMonth}
              onMonthChange={setSelectedMonth}
            />
          )}

          {activePage === 'reports' && <Reports transactions={transactions} />}

          {activePage === 'settings' && (
            <Settings
              transactionCount={transactions.length}
              theme={theme}
              onChangeTheme={setTheme}
              onClearTransactions={handleClearTransactions}
              onExportTransactions={handleExportTransactions}
              onImportTransactions={handleImportTransactions}
            />
          )}
        </main>
      </div>
    </div>
  )
}

export default AppLayout
