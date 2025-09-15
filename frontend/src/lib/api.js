export const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000'

export async function apiFetch(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Accept': 'application/json',
      ...options?.headers,
    },
    ...options,
  })
  const contentType = res.headers.get('content-type') || ''
  if (!res.ok) {
    let detail = `Request failed (${res.status})`
    if (contentType.includes('application/json')) {
      const j = await res.json().catch(() => ({}))
      detail = j.detail || j.message || detail
    } else {
      const t = await res.text().catch(() => '')
      if (t) detail = t
    }
    throw new Error(detail)
  }
  if (contentType.includes('application/json')) return res.json()
  return res.text()
}
