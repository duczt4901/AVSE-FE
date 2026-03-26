import { useMemo, useState } from 'react'
import { useCanAccessResource } from '@/shared/auth/use-can-access-resource'
import type { StaffQueryParams, StaffRow } from '../types/staff'
import {
  DataTableBulkActions,
  DataTableColumnFilters,
  DataTableEmptyState,
  DataTableErrorState,
  DataTableLoadingState,
  DataTablePagination,
  DataTableRowActions,
  DataTableSearch,
  DataTableSelectionCell,
  DataTableShell,
  DataTableStatusCell,
  DataTableStickyContainer,
  DataTableToolbar,
  DataTableViewOptions,
  EditableCellTrigger,
} from './data-table/primitives'

interface Props {
  rows: StaffRow[]
  total: number
  query: StaffQueryParams
  isLoading: boolean
  isError: boolean
  onRetry: () => void
  onQueryChange: (next: StaffQueryParams) => void
  onEdit: (row: StaffRow) => void
}

export function StaffDirectoryTable({ rows, total, query, isLoading, isError, onRetry, onQueryChange, onEdit }: Props) {
  const [selected, setSelected] = useState<number[]>([])
  const [hideEmail, setHideEmail] = useState(false)

  const toggleSelect = (id: number, checked: boolean) => {
    setSelected((prev) => (checked ? [...prev, id] : prev.filter((item) => item !== id)))
  }

  const selectedSet = useMemo(() => new Set(selected), [selected])

  return (
    <DataTableShell>
      <DataTableToolbar>
        <DataTableSearch value={query.search} onChange={(search) => onQueryChange({ ...query, search, page: 1 })} />
        <DataTableColumnFilters value={query.status} onChange={(status) => onQueryChange({ ...query, status: status as StaffQueryParams['status'], page: 1 })} />
        <DataTableViewOptions hiddenEmail={hideEmail} onToggleEmail={() => setHideEmail((prev) => !prev)} />
      </DataTableToolbar>

      <DataTableBulkActions selectedCount={selected.length} onClear={() => setSelected([])} />

      <DataTableStickyContainer>
        {isLoading ? <DataTableLoadingState /> : null}
        {isError ? <DataTableErrorState onRetry={onRetry} /> : null}
        {!isLoading && !isError && rows.length === 0 ? <DataTableEmptyState /> : null}

        {!isLoading && !isError && rows.length > 0 ? (
          <table className='w-full text-sm'>
            <thead className='bg-muted/50 text-xs uppercase text-muted-foreground'>
              <tr>
                <th className='w-10 p-3 text-left'>Sel</th>
                <th className='p-3 text-left'>Name</th>
                {!hideEmail ? <th className='p-3 text-left'>Email</th> : null}
                <th className='p-3 text-left'>Role</th>
                <th className='p-3 text-center'>Status</th>
                <th className='p-3 text-right tabular-nums'>Classes</th>
                <th className='w-28 p-3 text-right'>Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <StaffRowItem key={row.id} row={row} selected={selectedSet.has(row.id)} onSelect={(checked) => toggleSelect(row.id, checked)} onEdit={() => onEdit(row)} hideEmail={hideEmail} />
              ))}
            </tbody>
          </table>
        ) : null}
        <DataTablePagination page={query.page} pageSize={query.pageSize} total={total} onPageChange={(page) => onQueryChange({ ...query, page })} />
      </DataTableStickyContainer>
    </DataTableShell>
  )
}

function StaffRowItem({ row, selected, onSelect, onEdit, hideEmail }: { row: StaffRow; selected: boolean; onSelect: (checked: boolean) => void; onEdit: () => void; hideEmail: boolean }) {
  const canEdit = useCanAccessResource('staff', row.id, 'staff:update:status')

  return (
    <tr className='border-t border-border transition-colors hover:bg-muted/20'>
      <td className='p-3 align-middle'><DataTableSelectionCell checked={selected} onChange={onSelect} /></td>
      <td className='p-3'>
        <EditableCellTrigger canEdit={canEdit} value={row.fullName} onClick={onEdit} />
      </td>
      {!hideEmail ? <td className='p-3 text-muted-foreground'>{row.email}</td> : null}
      <td className='p-3'>{row.role}</td>
      <td className='p-3 text-center'><DataTableStatusCell status={row.status} /></td>
      <td className='p-3 text-right tabular-nums'>{row.classesCount}</td>
      <td className='p-3 text-right'><DataTableRowActions onEdit={onEdit} /></td>
    </tr>
  )
}
