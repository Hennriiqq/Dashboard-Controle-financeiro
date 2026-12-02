import {
  ArrowLeftRight,
  ChartColumn,
  LayoutDashboard,
  Settings,
  Tags,
} from 'lucide-react'

export const navItems = [
  { id: 'overview', label: 'Visão geral', icon: LayoutDashboard },
  { id: 'transactions', label: 'Transações', icon: ArrowLeftRight },
  { id: 'categories', label: 'Categorias', icon: Tags },
  { id: 'reports', label: 'Relatórios', icon: ChartColumn },
  { id: 'settings', label: 'Configurações', icon: Settings },
]
