import { Component } from 'react'
import { AlertTriangle, RefreshCw } from 'lucide-react'

class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, info) {
    console.error('Erro inesperado na aplicação', error, info)
  }

  handleReload = () => {
    window.location.reload()
  }

  render() {
    if (!this.state.hasError) return this.props.children

    return (
      <main className="flex min-h-screen items-center justify-center bg-background px-4">
        <div className="w-full max-w-md rounded-2xl border border-border bg-surface p-6 text-center shadow-xl">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-negative-surface text-negative">
            <AlertTriangle size={22} />
          </span>
          <h1 className="mt-4 text-lg font-semibold text-foreground">
            Algo deu errado
          </h1>
          <p className="mt-2 text-sm text-muted">
            Ocorreu um erro inesperado ao carregar o dashboard. Seus dados
            continuam salvos neste navegador.
          </p>
          <button
            type="button"
            onClick={this.handleReload}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700"
          >
            <RefreshCw size={16} />
            Recarregar página
          </button>
        </div>
      </main>
    )
  }
}

export default ErrorBoundary
