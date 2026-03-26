import { useCallback, useEffect, useMemo, useState } from 'react'
import { SessionStoreContext } from './session-store'
import { bootstrapSession } from './session-query'
import type { AuthStatus, SessionUser } from './auth-types'
import { tokenManager } from './token-manager'

interface Props {
  children: React.ReactNode
}

export function AuthProvider({ children }: Props) {
  const [status, setStatus] = useState<AuthStatus>('loading')
  const [user, setUser] = useState<SessionUser | null>(null)
  const [accessToken, setAccessToken] = useState<string | null>(tokenManager.get())

  const hydrate = useCallback(async () => {
    setStatus('loading')
    const nextUser = await bootstrapSession(accessToken)
    setUser(nextUser)
    setStatus(nextUser ? 'authenticated' : 'unauthenticated')
  }, [accessToken])

  useEffect(() => {
    void hydrate()
  }, [hydrate])

  const login = useCallback(async (email: string, password: string) => {
    if (!email || !password) return
    setStatus('loading')
    await new Promise((resolve) => setTimeout(resolve, 350))
    const fakeToken = 'stub.jwt.token'
    tokenManager.set(fakeToken)
    setAccessToken(fakeToken)
  }, [])

  const logout = useCallback(() => {
    tokenManager.clear()
    setAccessToken(null)
    setUser(null)
    setStatus('unauthenticated')
  }, [])

  const value = useMemo(
    () => ({
      status,
      user,
      accessToken,
      login,
      logout,
      refresh: hydrate,
    }),
    [accessToken, hydrate, login, logout, status, user],
  )

  return <SessionStoreContext.Provider value={value}>{children}</SessionStoreContext.Provider>
}
