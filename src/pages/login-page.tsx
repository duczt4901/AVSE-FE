import { useState } from 'react'
import { useSession } from '@/shared/auth/use-session'
import { Button } from '@/shared/ui/button'
import { Input } from '@/shared/ui/input'

export function LoginPage({ onSuccess }: { onSuccess: () => void }) {
  const { login, status } = useSession()
  const [email, setEmail] = useState('duc.tran@avse.internal')
  const [password, setPassword] = useState('')

  return (
    <div className='w-full max-w-md rounded-xl border border-border bg-card p-6 shadow-sm'>
      <h1 className='mb-1 text-xl font-semibold'>AVSE Admin</h1>
      <p className='mb-4 text-sm text-muted-foreground'>Sign in to continue.</p>
      <div className='space-y-3'>
        <Input value={email} onChange={(event) => setEmail(event.target.value)} placeholder='Email' />
        <Input type='password' value={password} onChange={(event) => setPassword(event.target.value)} placeholder='Password' />
        <Button
          className='w-full'
          onClick={async () => {
            await login(email, password)
            onSuccess()
          }}
          disabled={status === 'loading'}
        >
          {status === 'loading' ? 'Signing in…' : 'Sign in'}
        </Button>
      </div>
    </div>
  )
}
