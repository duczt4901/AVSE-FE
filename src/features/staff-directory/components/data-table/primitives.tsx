import { Badge } from '@/shared/ui/badge'
import { Button } from '@/shared/ui/button'
import { Input } from '@/shared/ui/input'
import { Skeleton } from '@/shared/ui/skeleton'
import { cn } from '@/shared/lib/cn'
import type { StaffRow } from '../../types/staff'

export function DataTableStickyContainer({ children }: { children: React.ReactNode }) {
  return <div className='overflow-hidden rounded-lg border border-border bg-card'>{children}</div>
}

export function DataTableShell({ children }: { children: React.ReactNode }) {
  return <section className='space-y-3'>{children}</section>
}

export function DataTableToolbar({ children }: { children: React.ReactNode }) {
  return <div className='flex flex-wrap items-center gap-2'>{children}</div>
}

export function DataTableSearch({ value, onChange }: { value: string; onChange: (next: string) => void }) {
  return <Input value={value} onChange={(event) => onChange(event.target.value)} placeholder='Search staff…' className='w-64' />
}

export function DataTableColumnFilters({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <select className='h-9 rounded-md border border-border bg-background px-3 text-sm' value={value} onChange={(event) => onChange(event.target.value)}>
      <option value='all'>All status</option>
      <option value='active'>Active</option>
      <option value='inactive'>Inactive</option>
      <option value='suspended'>Suspended</option>
    </select>
  )
}

export function DataTableViewOptions({ hiddenEmail, onToggleEmail }: { hiddenEmail: boolean; onToggleEmail: () => void }) {
  return (
    <Button variant='secondary' onClick={onToggleEmail}>
      {hiddenEmail ? 'Show email' : 'Hide email'}
    </Button>
  )
}

export function DataTableBulkActions({ selectedCount, onClear }: { selectedCount: number; onClear: () => void }) {
  if (!selectedCount) return null
  return (
    <div className='rounded-md border border-border bg-muted/50 p-2 text-sm'>
      {selectedCount} selected · <button className='underline' onClick={onClear}>Clear</button>
    </div>
  )
}

export function DataTableLoadingState() {
  return (
    <div className='space-y-2 p-4'>
      {Array.from({ length: 7 }).map((_, index) => (
        <Skeleton key={index} className='h-10 w-full' />
      ))}
    </div>
  )
}

export function DataTableEmptyState() {
  return <div className='p-8 text-center text-sm text-muted-foreground'>No records match this query.</div>
}

export function DataTableErrorState({ onRetry }: { onRetry: () => void }) {
  return (
    <div className='space-y-2 p-8 text-center'>
      <p className='text-sm text-destructive'>Failed to load records.</p>
      <Button onClick={onRetry}>Retry</Button>
    </div>
  )
}

export function DataTableStatusCell({ status }: { status: StaffRow['status'] }) {
  const variant = status === 'active' ? 'bg-emerald-100 text-emerald-700' : status === 'inactive' ? 'bg-zinc-100 text-zinc-700' : 'bg-amber-100 text-amber-700'
  return <Badge className={cn('capitalize', variant)}>{status}</Badge>
}

export function DataTableSelectionCell({ checked, onChange }: { checked: boolean; onChange: (checked: boolean) => void }) {
  return <input type='checkbox' checked={checked} onChange={(event) => onChange(event.target.checked)} className='h-4 w-4 accent-primary' />
}

export function DataTableRowActions({ onEdit }: { onEdit: () => void }) {
  return (
    <Button variant='ghost' className='h-8 px-2 text-xs' onClick={onEdit}>
      Edit status
    </Button>
  )
}

export function EditableCellTrigger({ canEdit, value, onClick }: { canEdit: boolean; value: string; onClick: () => void }) {
  return (
    <button
      disabled={!canEdit}
      onClick={onClick}
      className={cn(
        'rounded px-1.5 py-0.5 text-left text-sm transition',
        canEdit ? 'text-primary hover:bg-primary/10 focus-visible:ring-2 focus-visible:ring-ring' : 'cursor-default text-foreground',
      )}
    >
      {value}
    </button>
  )
}

export function DataTablePagination({ page, pageSize, total, onPageChange }: { page: number; pageSize: number; total: number; onPageChange: (page: number) => void }) {
  const max = Math.max(1, Math.ceil(total / pageSize))
  return (
    <div className='flex items-center justify-between p-3 text-sm'>
      <p className='text-muted-foreground'>Page {page} of {max}</p>
      <div className='flex gap-2'>
        <Button variant='secondary' disabled={page <= 1} onClick={() => onPageChange(page - 1)}>Prev</Button>
        <Button variant='secondary' disabled={page >= max} onClick={() => onPageChange(page + 1)}>Next</Button>
      </div>
    </div>
  )
}
