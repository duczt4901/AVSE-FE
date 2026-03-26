export interface StaffRow {
  id: number
  fullName: string
  email: string
  role: string
  status: 'active' | 'inactive' | 'suspended'
  classesCount: number
}

export interface StaffQueryParams {
  page: number
  pageSize: number
  search: string
  status: 'all' | StaffRow['status']
  sortBy: 'fullName' | 'email' | 'classesCount'
  sortDir: 'asc' | 'desc'
}
