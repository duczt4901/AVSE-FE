import { useMemo } from 'react'
import type { ResourceType } from '@/shared/types/common'
import { canAccessResource } from './permission-resolver'
import { useSession } from './use-session'

export function useCanAccessResource(resourceType: ResourceType, resourceIndex: number, permission: string) {
  const { user } = useSession()
  return useMemo(() => canAccessResource(user, resourceType, resourceIndex, permission), [permission, resourceIndex, resourceType, user])
}
