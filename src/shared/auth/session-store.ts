import { createContext } from 'react'
import type { SessionState } from './auth-types'

export interface SessionStoreValue extends SessionState {
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  refresh: () => Promise<void>
}

export const SessionStoreContext = createContext<SessionStoreValue | null>(null)
