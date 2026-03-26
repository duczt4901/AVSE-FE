import { Skeleton } from '@/shared/ui/skeleton'

export function PageHeader({ title, subtitle, loading = false }: { title: string; subtitle?: string; loading?: boolean }) {
  if (loading) {
    return (
      <div className='space-y-2'>
        <Skeleton className='h-6 w-44' />
        <Skeleton className='h-4 w-80' />
      </div>
    )
  }

  return (
    <div className='space-y-1'>
      <h2 className='text-lg font-semibold'>{title}</h2>
      {subtitle ? <p className='text-sm text-muted-foreground'>{subtitle}</p> : null}
    </div>
  )
}
