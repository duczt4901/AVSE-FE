import { useEffect, useState } from 'react'
import { Button } from '@/shared/ui/button'
import { Sheet } from '@/shared/ui/sheet'
import type { StaffRow } from '../types/staff'

export function CellEditSheet({
  row,
  open,
  onClose,
  onSave,
  isPending,
  error,
}: {
  row: StaffRow | null
  open: boolean
  onClose: () => void
  onSave: (status: StaffRow['status']) => void
  isPending: boolean
  error: string | null
}) {
  const [value, setValue] = useState<StaffRow['status']>('active')

  useEffect(() => {
    if (row) setValue(row.status)
  }, [row])

  if (!row) return null

  return (
    <Sheet open={open} onClose={onClose} title='Edit status' description={`${row.fullName} · #${row.id}`}>
      <div className='space-y-4'>
        <label className='block space-y-1 text-sm'>
          <span className='text-muted-foreground'>Status</span>
          <select className='h-9 w-full rounded-md border border-border bg-background px-3' value={value} onChange={(event) => setValue(event.target.value as StaffRow['status'])}>
            <option value='active'>Active</option>
            <option value='inactive'>Inactive</option>
            <option value='suspended'>Suspended</option>
          </select>
        </label>
        {error ? <p className='text-sm text-destructive'>{error}</p> : null}
        <div className='flex justify-end gap-2'>
          <Button variant='secondary' onClick={onClose}>Cancel</Button>
          <Button onClick={() => onSave(value)} disabled={isPending}>{isPending ? 'Saving…' : 'Save'}</Button>
        </div>
      </div>
    </Sheet>
  )
}
