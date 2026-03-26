import { cn } from '@/shared/lib/cn'

interface SheetProps {
  open: boolean
  title: string
  description?: string
  onClose: () => void
  children: React.ReactNode
}

export function Sheet({ open, title, description, onClose, children }: SheetProps) {
  if (!open) return null

  return (
    <div className='fixed inset-0 z-sheet'>
      <button aria-label='close' onClick={onClose} className='absolute inset-0 bg-black/40' />
      <section
        className={cn(
          'absolute right-0 top-0 h-full w-full max-w-md border-l border-border bg-background p-6 shadow-lg',
          'animate-in slide-in-from-right duration-200',
        )}
      >
        <header className='mb-4'>
          <h2 className='text-base font-semibold'>{title}</h2>
          {description ? <p className='text-sm text-muted-foreground'>{description}</p> : null}
        </header>
        {children}
      </section>
    </div>
  )
}
