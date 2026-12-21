import { useEffect, useState } from 'react'

// Simula la latencia de una API para mostrar estados de carga.
// Cuando exista un backend, reemplazar `loader` por una llamada real.
export function useAsyncData(loader, deps = []) {
  const [state, setState] = useState({ status: 'loading', data: null, error: null })

  useEffect(() => {
    let cancelled = false
    setState({ status: 'loading', data: null, error: null })

    Promise.resolve()
      .then(loader)
      .then((data) => {
        if (!cancelled) setState({ status: 'success', data, error: null })
      })
      .catch((error) => {
        if (!cancelled) setState({ status: 'error', data: null, error })
      })

    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return state
}
