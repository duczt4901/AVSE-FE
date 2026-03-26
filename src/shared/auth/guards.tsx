import type { ReactNode } from 'react'
import { useSession } from './use-session'
import { useCan, useCanAny } from './use-can'

export function ProtectedRoute({ children }: { children: ReactNode }) {
  const { status } = useSession()
  if (status === 'loading') return <div className='p-6 text-sm text-muted-foreground'>Loading session…</div>
  if (status !== 'authenticated') return <div className='p-6 text-sm text-destructive'>Please sign in.</div>
  return <>{children}</>
}

export function RequirePermission({ permission, children }: { permission: string; children: ReactNode }) {
  const allowed = useCan(permission)
  if (!allowed) return null
  return <>{children}</>
}

export function Can({ any, children }: { any: string[]; children: ReactNode }) {
  const allowed = useCanAny(any)
  if (!allowed) return null
  return <>{children}</>
}
