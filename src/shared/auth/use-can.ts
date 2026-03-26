import { useMemo } from 'react'
import { can, canAll, canAny } from './permission-resolver'
import { useSession } from './use-session'

export function useCan(permission: string) {
  const { user } = useSession()
  return useMemo(() => can(user, permission), [permission, user])
}

export function useCanAny(permissions: string[]) {
  const { user } = useSession()
  return useMemo(() => canAny(user, permissions), [permissions, user])
}

export function useCanAll(permissions: string[]) {
  const { user } = useSession()
  return useMemo(() => canAll(user, permissions), [permissions, user])
}
