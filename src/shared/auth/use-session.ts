import { useContext } from 'react'
import { SessionStoreContext } from './session-store'

export function useSession() {
  const context = useContext(SessionStoreContext)
  if (!context) throw new Error('useSession must be used within AuthProvider')
  return context
}
