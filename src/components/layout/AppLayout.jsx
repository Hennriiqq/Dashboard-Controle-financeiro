import { useEffect, useState } from 'react'
import { navItems } from '../../data/navigation'
import { useTheme } from '../../hooks/useTheme'
import { useTransactions } from '../../hooks/useTransactions'
import ComingSoon from '../../pages/ComingSoon'
import Dashboard from '../../pages/Dashboard'
import Transactions from '../../pages/Transactions'
import Header from './Header'
import Sidebar from './Sidebar'

function AppLayout() {
  const [activePage, setActivePage] = useState('overview')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [transactions, setTransactions] = useTransactions()
  const { theme, toggleTheme } = useTheme()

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
            <Dashboard transactions={transactions} />
          )}

          {activePage === 'transactions' && (
            <Transactions
              transactions={transactions}
              onAdd={handleAddTransaction}
              onUpdate={handleUpdateTransaction}
              onDelete={handleDeleteTransaction}
            />
          )}

          {activePage !== 'overview' && activePage !== 'transactions' && (
            <ComingSoon title={currentPage.label} />
          )}
        </main>
      </div>
    </div>
  )
}

export default AppLayout
