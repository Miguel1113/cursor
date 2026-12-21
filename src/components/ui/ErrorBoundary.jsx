import { Component } from 'react'
import { ErrorState } from './StatusViews'

// Captura errores de render para que la app no quede en blanco.
export default class ErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, info) {
    console.error('Error de interfaz:', error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="mx-auto max-w-xl px-4 py-16">
          <ErrorState message="Algo salió mal al mostrar esta página. Recarga la página o vuelve al inicio." />
        </div>
      )
    }
    return this.props.children
  }
}
