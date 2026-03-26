import { AppShellLayout } from '@/app/layouts/app-shell-layout'
import { AuthLayout } from '@/app/layouts/auth-layout'
import { routes } from './routes'
import { useHashRoute } from './use-hash-route'
import { DashboardPage } from '@/pages/dashboard-page'
import { LoginPage } from '@/pages/login-page'
import { StaffDirectoryPage } from '@/features/staff-directory/components/staff-directory-page'
import { ProtectedRoute } from '@/shared/auth/guards'

export function AppRouter() {
  const { path, navigate } = useHashRoute()

  const route = routes.find((item) => item.path === path) ?? routes.find((item) => item.path === '/dashboard')!

  if (route.path === '/login') {
    return (
      <AuthLayout>
        <LoginPage onSuccess={() => navigate('/dashboard')} />
      </AuthLayout>
    )
  }

  return (
    <ProtectedRoute>
      <AppShellLayout currentPath={route.path} onNavigate={navigate} pageTitle={route.title}>
        {route.path === '/dashboard' ? <DashboardPage /> : null}
        {route.path === '/staff-directory' ? <StaffDirectoryPage /> : null}
      </AppShellLayout>
    </ProtectedRoute>
  )
}
