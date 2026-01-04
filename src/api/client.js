const API_BASE = import.meta.env.VITE_API_URL || ''

export async function apiFetch(path, options = {}) {
  const url = `${API_BASE}${path}`

  const headers = {
    ...(options.headers || {}),
  }

  let body = options.body
  if (options.json !== undefined) {
    headers['content-type'] = 'application/json'
    body = JSON.stringify(options.json)
  }

  const res = await fetch(url, {
    ...options,
    headers,
    body,
    credentials: 'include',
  })

  const contentType = res.headers.get('content-type') || ''
  const data = contentType.includes('application/json') ? await res.json().catch(() => null) : await res.text().catch(() => '')

  if (!res.ok) {
    const message =
      (data && typeof data === 'object' && typeof data.error === 'string' && data.error) ||
      (typeof data === 'string' && data) ||
      `Request failed (${res.status})`
    throw new Error(message)
  }

  return data
}
