import { useSession } from '@/shared/auth/use-session'
import { Button } from '@/shared/ui/button'

export function AccountMenu() {
  const { user, logout } = useSession()

  return (
    <div className='flex items-center gap-2 rounded-md border border-border px-2 py-1'>
      <div className='text-right'>
        <p className='text-xs font-medium'>{user?.displayName ?? 'Guest'}</p>
        <p className='text-[11px] text-muted-foreground'>{user?.email ?? 'unknown'}</p>
      </div>
      <Button variant='ghost' className='h-7 px-2 text-xs' onClick={logout}>
        Sign out
      </Button>
    </div>
  )
}
