import { useState } from 'react'
import { PageHeader } from '@/widgets/page-header'
import { useStaffQuery } from '../queries/use-staff-query'
import type { StaffQueryParams, StaffRow } from '../types/staff'
import { StaffDirectoryTable } from './staff-directory-table'
import { CellEditSheet } from './cell-edit-sheet'
import { useUpdateStaffStatus } from '../mutations/use-update-staff-status'

const initialQuery: StaffQueryParams = {
  page: 1,
  pageSize: 10,
  search: '',
  status: 'all',
  sortBy: 'fullName',
  sortDir: 'asc',
}

export function StaffDirectoryPage() {
  const [query, setQuery] = useState<StaffQueryParams>(initialQuery)
  const [editingRow, setEditingRow] = useState<StaffRow | null>(null)
  const [sheetOpen, setSheetOpen] = useState(false)

  const staffQuery = useStaffQuery(query)
  const mutation = useUpdateStaffStatus(staffQuery.refresh)

  const openEdit = (row: StaffRow) => {
    setEditingRow(row)
    setSheetOpen(true)
  }

  const onClose = () => {
    setSheetOpen(false)
    setEditingRow(null)
  }

  return (
    <section className='space-y-4 animate-in fade-in slide-in-from-bottom-1 duration-200'>
      <PageHeader
        title='Staff directory'
        subtitle='Permission-aware operations table with server-driven pagination and scoped inline editing.'
        loading={staffQuery.isLoading && staffQuery.rows.length === 0}
      />

      <StaffDirectoryTable
        rows={staffQuery.rows}
        total={staffQuery.total}
        query={query}
        isLoading={staffQuery.isLoading}
        isError={staffQuery.isError}
        onRetry={staffQuery.refresh}
        onQueryChange={setQuery}
        onEdit={openEdit}
      />

      <CellEditSheet
        row={editingRow}
        open={sheetOpen}
        onClose={onClose}
        isPending={mutation.isPending}
        error={mutation.error}
        onSave={async (status) => {
          if (!editingRow) return
          await mutation.mutate(editingRow.id, status)
          onClose()
        }}
      />
    </section>
  )
}
