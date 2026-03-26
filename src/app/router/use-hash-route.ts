import { useEffect, useState } from 'react'

const normalize = (hash: string) => hash.replace(/^#/, '') || '/dashboard'

export function useHashRoute() {
  const [path, setPath] = useState(() => normalize(window.location.hash))

  useEffect(() => {
    const onHashChange = () => setPath(normalize(window.location.hash))
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const navigate = (nextPath: string) => {
    window.location.hash = nextPath
  }

  return { path, navigate }
}
