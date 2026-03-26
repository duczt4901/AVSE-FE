import type { SessionUser } from './auth-types'

export async function bootstrapSession(accessToken: string | null): Promise<SessionUser | null> {
  if (!accessToken) return null
  await new Promise((resolve) => setTimeout(resolve, 400))

  return {
    id: 7,
    displayName: 'Duc Tran',
    email: 'duc.tran@avse.internal',
    roles: ['admin'],
    globalPermissions: ['staff:view', 'staff:update:status', 'dashboard:view'],
    bindings: [
      {
        resourceType: 'staff',
        resourceIndex: 1024,
        permissions: ['staff:update:status'],
        active: true,
      },
    ],
  }
}
