import { useEffect, useState } from 'react'
import { navItems } from '../data/navigation'

const DEFAULT_PAGE = navItems[0].id

function isValidPage(page) {
  return navItems.some((item) => item.id === page)
}

function readPageFromHash() {
  const page = window.location.hash.replace(/^#\/?/, '')

  return isValidPage(page) ? page : DEFAULT_PAGE
}

export function useHashPage() {
  const [activePage, setActivePage] = useState(readPageFromHash)

  useEffect(() => {
    const handleHashChange = () => setActivePage(readPageFromHash())

    window.addEventListener('hashchange', handleHashChange)

    if (!isValidPage(window.location.hash.replace(/^#\/?/, ''))) {
      window.history.replaceState(null, '', `#${DEFAULT_PAGE}`)
    }

    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  const navigate = (page) => {
    if (!isValidPage(page)) return

    window.location.hash = page
    setActivePage(page)
  }

  return [activePage, navigate]
}
