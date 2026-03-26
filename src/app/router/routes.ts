import type { Permission } from '@/shared/types/common'

export interface AppRoute {
  path: string
  title: string
  requiresAuth?: boolean
  requiredPermissions?: Permission[]
  requiredAnyPermissions?: Permission[]
  navGroup?: 'overview' | 'operations'
  icon?: string
}

export const routes: AppRoute[] = [
  { path: '/login', title: 'Login' },
  {
    path: '/dashboard',
    title: 'Dashboard',
    requiresAuth: true,
    requiredAnyPermissions: ['dashboard:view'],
    navGroup: 'overview',
    icon: 'layout',
  },
  {
    path: '/staff-directory',
    title: 'Staff Directory',
    requiresAuth: true,
    requiredAnyPermissions: ['staff:view'],
    navGroup: 'operations',
    icon: 'users',
  },
]
