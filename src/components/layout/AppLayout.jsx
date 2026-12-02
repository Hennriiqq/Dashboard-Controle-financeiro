import { useEffect, useState } from 'react'
import { navItems } from '../../data/navigation'
import { sampleTransactions } from '../../data/transactions'
import { useTheme } from '../../hooks/useTheme'
import { useTransactions } from '../../hooks/useTransactions'
import Categories from '../../pages/Categories'
import Dashboard from '../../pages/Dashboard'
import Reports from '../../pages/Reports'
import Settings from '../../pages/Settings'
import Transactions from '../../pages/Transactions'
import Header from './Header'
import Sidebar from './Sidebar'

function AppLayout() {
  const [activePage, setActivePage] = useState('overview')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [transactions, setTransactions] = useTransactions()
  const { theme, setTheme, toggleTheme } = useTheme()

  useEffect(() => {
    if (!sidebarOpen) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setSidebarOpen(false)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [sidebarOpen])

  const currentPage =
    navItems.find((item) => item.id === activePage) ?? navItems[0]

  const handleNavigate = (id) => {
    setActivePage(id)
    setSidebarOpen(false)
  }

  const handleAddTransaction = (data) => {
    const newTransaction = { ...data, id: crypto.randomUUID() }
    setTransactions((current) => [newTransaction, ...current])
  }

  const handleUpdateTransaction = (id, data) => {
    setTransactions((current) =>
      current.map((transaction) =>
        transaction.id === id ? { ...transaction, ...data } : transaction,
      ),
    )
  }

  const handleDeleteTransaction = (id) => {
    setTransactions((current) =>
      current.filter((transaction) => transaction.id !== id),
    )
  }

  const handleRestoreSampleData = () => {
    setTransactions([...sampleTransactions])
  }

  const handleClearTransactions = () => {
    setTransactions([])
  }

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar
        activePage={activePage}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onNavigate={handleNavigate}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          title={currentPage.label}
          onOpenSidebar={() => setSidebarOpen(true)}
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {activePage === 'overview' && (
            <Dashboard
              transactions={transactions}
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
            <Categories transactions={transactions} />
          )}

          {activePage === 'reports' && (
            <Reports transactions={transactions} />
          )}

          {activePage === 'settings' && (
            <Settings
              transactionCount={transactions.length}
              theme={theme}
              onChangeTheme={setTheme}
              onRestoreSampleData={handleRestoreSampleData}
              onClearTransactions={handleClearTransactions}
            />
          )}
        </main>
      </div>
    </div>
  )
}

export default AppLayout
