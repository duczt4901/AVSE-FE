import type { PaginatedResponse } from '@/shared/types/common'
import type { StaffQueryParams, StaffRow } from '../types/staff'

const staffSeed: StaffRow[] = Array.from({ length: 57 }).map((_, index) => ({
  id: index + 1000,
  fullName: `Staff ${index + 1}`,
  email: `staff.${index + 1}@avse.internal`,
  role: index % 3 === 0 ? 'Teacher' : index % 3 === 1 ? 'Coordinator' : 'Admin',
  status: index % 5 === 0 ? 'inactive' : index % 7 === 0 ? 'suspended' : 'active',
  classesCount: (index * 3) % 24,
}))

export async function fetchStaffList(params: StaffQueryParams): Promise<PaginatedResponse<StaffRow>> {
  await new Promise((resolve) => setTimeout(resolve, 450))

  let filtered = staffSeed.filter((row) =>
    [row.fullName, row.email, row.role].join(' ').toLowerCase().includes(params.search.toLowerCase()),
  )

  if (params.status !== 'all') {
    filtered = filtered.filter((row) => row.status === params.status)
  }

  filtered = [...filtered].sort((left, right) => {
    const factor = params.sortDir === 'asc' ? 1 : -1
    const l = left[params.sortBy]
    const r = right[params.sortBy]
    if (l > r) return factor
    if (l < r) return -factor
    return 0
  })

  const start = (params.page - 1) * params.pageSize
  const items = filtered.slice(start, start + params.pageSize)

  return {
    items,
    total: filtered.length,
    page: params.page,
    pageSize: params.pageSize,
  }
}

export async function updateStaffStatus(staffId: number, status: StaffRow['status']) {
  await new Promise((resolve) => setTimeout(resolve, 400))
  const target = staffSeed.find((item) => item.id === staffId)
  if (!target) throw new Error('Staff not found')
  target.status = status
  return target
}
