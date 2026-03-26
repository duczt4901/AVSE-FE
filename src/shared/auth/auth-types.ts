import type { Permission, ResourceType } from '@/shared/types/common'

export interface ScopedBinding {
  resourceType: ResourceType
  resourceIndex: number
  permissions: Permission[]
  active: boolean
  validFrom?: string
  validTo?: string
}

export interface SessionUser {
  id: number
  displayName: string
  email: string
  roles: string[]
  globalPermissions: Permission[]
  bindings: ScopedBinding[]
}

export type AuthStatus = 'idle' | 'loading' | 'authenticated' | 'unauthenticated' | 'expired'

export interface SessionState {
  status: AuthStatus
  user: SessionUser | null
  accessToken: string | null
}
