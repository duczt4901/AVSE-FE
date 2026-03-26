import { STORAGE_KEYS } from '@/shared/constants/storage-keys'

export const tokenManager = {
  get: () => localStorage.getItem(STORAGE_KEYS.authToken),
  set: (token: string) => localStorage.setItem(STORAGE_KEYS.authToken, token),
  clear: () => localStorage.removeItem(STORAGE_KEYS.authToken),
}
