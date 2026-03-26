import { useState } from "react"
import { STORAGE_KEYS } from '@/shared/constants/storage-keys'
import { cn } from '@/shared/lib/cn'
import { useSession } from '@/shared/auth/use-session'
import { routes } from '@/app/router/routes'
import { AccountMenu } from '@/widgets/account-menu'
import { Skeleton } from '@/shared/ui/skeleton'
import { Button } from '@/shared/ui/button'

interface Props {
  currentPath: string
  onNavigate: (path: string) => void
  children: React.ReactNode
  pageTitle: string
}

const iconMap: Record<string, string> = {
  layout: '▦',
  users: '◉',
}

export function AppShellLayout({ currentPath, onNavigate, children, pageTitle }: Props) {
  const { status, user } = useSession()
  const [collapsed, setCollapsed] = usePersistentSidebarState()

  const navItems = routes.filter((route) => route.navGroup)

  return (
    <div className='min-h-screen bg-background text-foreground'>
      <div className='flex'>
        <aside
          className={cn(
            'sticky top-0 h-screen border-r border-border bg-card transition-[width] duration-200',
            collapsed ? 'w-16' : 'w-64',
          )}
        >
          <div className='flex h-14 items-center justify-between border-b border-border px-3'>
            <span className={cn('text-sm font-semibold', collapsed && 'hidden')}>AVSE Admin</span>
            <Button variant='ghost' className='h-8 w-8 px-0' onClick={() => setCollapsed(!collapsed)}>
              {collapsed ? '→' : '←'}
            </Button>
          </div>

          {status === 'loading' ? (
            <div className='space-y-3 p-3'>
              <Skeleton className='h-8 w-full' />
              <Skeleton className='h-8 w-full' />
            </div>
          ) : (
            <nav className='space-y-6 p-3'>
              {(['overview', 'operations'] as const).map((group) => (
                <div key={group}>
                  {!collapsed ? <h3 className='mb-2 px-2 text-xs uppercase text-muted-foreground'>{group}</h3> : null}
                  <ul className='space-y-1'>
                    {navItems
                      .filter((item) => item.navGroup === group)
                      .filter((item) => !item.requiredAnyPermissions || item.requiredAnyPermissions.some((permission) => user?.globalPermissions.includes(permission)))
                      .map((item) => {
                        const active = currentPath === item.path
                        return (
                          <li key={item.path}>
                            <button
                              className={cn(
                                'flex w-full items-center gap-2 rounded-md px-2 py-2 text-sm transition-colors hover:bg-muted',
                                active && 'bg-muted font-medium text-primary',
                              )}
                              onClick={() => onNavigate(item.path)}
                            >
                              <span className='inline-flex w-5 justify-center'>{iconMap[item.icon ?? 'layout']}</span>
                              {!collapsed ? <span>{item.title}</span> : null}
                            </button>
                          </li>
                        )
                      })}
                  </ul>
                </div>
              ))}
            </nav>
          )}
        </aside>

        <div className='flex min-h-screen flex-1 flex-col'>
          <header className='sticky top-0 z-header flex h-14 items-center justify-between border-b border-border bg-background/90 px-6 backdrop-blur'>
            <div>
              <h1 className='text-sm font-semibold'>{pageTitle}</h1>
              <p className='text-xs text-muted-foreground'>Internal operations dashboard</p>
            </div>
            <div className='flex items-center gap-3'>
              <Button variant='secondary' className='text-xs'>
                Search ⌘K
              </Button>
              <AccountMenu />
            </div>
          </header>
          <main className='flex-1 p-6'>{children}</main>
        </div>
      </div>
    </div>
  )
}

function usePersistentSidebarState() {
  const [collapsed, setCollapsed] = useState(() => localStorage.getItem(STORAGE_KEYS.sidebarCollapsed) === '1')

  const update = (next: boolean) => {
    setCollapsed(next)
    localStorage.setItem(STORAGE_KEYS.sidebarCollapsed, next ? '1' : '0')
  }

  return [collapsed, update] as const
}
