import { AuthProvider } from '@/shared/auth/auth-provider'

export function AppProviders({ children }: { children: React.ReactNode }) {
  return <AuthProvider>{children}</AuthProvider>
}
