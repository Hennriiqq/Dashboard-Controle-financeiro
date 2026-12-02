import { useEffect, useState } from 'react'
import { navItems } from '../../data/navigation'
import ComingSoon from '../../pages/ComingSoon'
import Dashboard from '../../pages/Dashboard'
import Header from './Header'
import Sidebar from './Sidebar'

function AppLayout() {
  const [activePage, setActivePage] = useState('overview')
  const [sidebarOpen, setSidebarOpen] = useState(false)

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

  return (
    <div className="flex min-h-screen bg-slate-50">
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
        />

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {activePage === 'overview' ? (
            <Dashboard />
          ) : (
            <ComingSoon title={currentPage.label} />
          )}
        </main>
      </div>
    </div>
  )
}

export default AppLayout
