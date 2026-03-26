import { useEffect, useState } from 'react'
import { fetchStaffList } from '../api/staff-api'
import type { StaffQueryParams, StaffRow } from '../types/staff'

interface StaffQueryResult {
  rows: StaffRow[]
  total: number
  isLoading: boolean
  isError: boolean
  refresh: () => void
}

export function useStaffQuery(params: StaffQueryParams): StaffQueryResult {
  const [rows, setRows] = useState<StaffRow[]>([])
  const [total, setTotal] = useState(0)
  const [isLoading, setLoading] = useState(true)
  const [isError, setError] = useState(false)
  const [version, setVersion] = useState(0)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(false)

    void fetchStaffList(params)
      .then((result) => {
        if (cancelled) return
        setRows(result.items)
        setTotal(result.total)
      })
      .catch(() => {
        if (cancelled) return
        setError(true)
      })
      .finally(() => {
        if (cancelled) return
        setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [params, version])

  return {
    rows,
    total,
    isLoading,
    isError,
    refresh: () => setVersion((x) => x + 1),
  }
}
