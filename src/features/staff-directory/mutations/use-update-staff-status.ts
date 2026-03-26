import { useState } from 'react'
import { updateStaffStatus } from '../api/staff-api'
import type { StaffRow } from '../types/staff'

export function useUpdateStaffStatus(onSuccess: () => void) {
  const [isPending, setPending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const mutate = async (staffId: number, status: StaffRow['status']) => {
    setPending(true)
    setError(null)
    try {
      await updateStaffStatus(staffId, status)
      onSuccess()
    } catch {
      setError('Unable to update status')
    } finally {
      setPending(false)
    }
  }

  return { mutate, isPending, error }
}
