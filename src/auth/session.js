import { apiFetch } from '../api/client.js'

// Industry note: do not trust client storage for auth state.
// Admin authentication is verified via httpOnly cookie on the backend.
export function getSession() {
  return null
}

export async function fetchAdminSession() {
  try {
    const data = await apiFetch('/api/auth/me')
    if (!data?.authenticated) return null
    if (data.role !== 'admin') return null
    const username = typeof data.username === 'string' ? data.username : 'admin'
    return { username, role: 'admin' }
  } catch {
    return null
  }
}

export async function login({ username, password }) {
  const u = username.trim()
  const p = password

  if (!u || !p) {
    throw new Error('Username and password are required')
  }

  const data = await apiFetch('/api/auth/admin/login', {
    method: 'POST',
    json: { username: u, password: p },
  })

  if (!data?.ok || data.role !== 'admin') {
    throw new Error('Invalid credentials')
  }

  return { username: data.username || u, role: 'admin' }
}

export async function logout() {
  try {
    await apiFetch('/api/auth/admin/logout', { method: 'POST' })
  } catch {
    void 0
  }
}
