import type { Permission, ResourceType } from '@/shared/types/common'
import type { ScopedBinding, SessionUser } from './auth-types'

const now = () => new Date().getTime()

const isBindingActive = (binding: ScopedBinding) => {
  if (!binding.active) return false
  const from = binding.validFrom ? new Date(binding.validFrom).getTime() : -Infinity
  const to = binding.validTo ? new Date(binding.validTo).getTime() : Infinity
  const current = now()
  return current >= from && current <= to
}

export function getResourcePermissions(user: SessionUser | null, resourceType: ResourceType, resourceIndex: number) {
  if (!user) return new Set<Permission>()
  const scoped = user.bindings
    .filter((binding) => binding.resourceType === resourceType && binding.resourceIndex === resourceIndex)
    .filter(isBindingActive)
    .flatMap((binding) => binding.permissions)

  return new Set<Permission>([...user.globalPermissions, ...scoped])
}

export function can(user: SessionUser | null, permission: Permission) {
  return Boolean(user && user.globalPermissions.includes(permission))
}

export function canAny(user: SessionUser | null, permissions: Permission[]) {
  return permissions.some((permission) => can(user, permission))
}

export function canAll(user: SessionUser | null, permissions: Permission[]) {
  return permissions.every((permission) => can(user, permission))
}

export function canAccessResource(
  user: SessionUser | null,
  resourceType: ResourceType,
  resourceIndex: number,
  permission: Permission,
) {
  const permissions = getResourcePermissions(user, resourceType, resourceIndex)
  return permissions.has(permission)
}
