import { tokenManager } from '@/shared/auth/token-manager'

interface RequestOptions extends RequestInit {
  query?: Record<string, string | number | undefined>
}

export async function httpClient<T>(url: string, options: RequestOptions = {}): Promise<T> {
  const token = tokenManager.get()
  const query = options.query
    ? `?${new URLSearchParams(Object.entries(options.query).filter((entry): entry is [string, string] => entry[1] !== undefined).map(([k, v]) => [k, String(v)]))}`
    : ''

  const response = await fetch(`${url}${query}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  })

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`)
  }

  return (await response.json()) as T
}
