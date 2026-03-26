export type Permission = string

export type ResourceType = 'class' | 'room' | 'staff' | 'term'

export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  pageSize: number
}
