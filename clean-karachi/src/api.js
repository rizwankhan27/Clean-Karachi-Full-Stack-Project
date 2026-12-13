import { useEffect, useState, useCallback } from 'react'
export const BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000'
export const file = (p) => (p ? (/^(https?:|data:|blob:)/.test(p) ? p : BASE + p) : null)
export const session = {
  get user() { try { return JSON.parse(localStorage.getItem('ck-user')) } catch { return null } },
  set(u, t) { localStorage.setItem('ck-user', JSON.stringify(u)); localStorage.setItem('ck-token', t) },
  clear() { localStorage.removeItem('ck-user'); localStorage.removeItem('ck-token') },
}
export async function api(path, { method = 'GET', body, form } = {}) {
  const headers = {}; const t = localStorage.getItem('ck-token'); if (t) headers.Authorization = 'Bearer ' + t
  let b; if (form) b = form; else if (body) { headers['Content-Type'] = 'application/json'; b = JSON.stringify(body) }
  let res
  try { res = await fetch(BASE + '/api' + path, { method, headers, body: b }) } catch { throw new Error('Cannot reach the server. Check that the backend is running.') }
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.message || 'Something went wrong')
  return data
}
export function useApi(path, enabled = true) {
  const [s, setS] = useState({ data: null, loading: !!(enabled && path), error: '' })
  const load = useCallback(() => {
    if (!enabled || !path) return
    setS(x => ({ ...x, loading: true }))
    api(path).then(d => setS({ data: d, loading: false, error: '' })).catch(e => setS({ data: null, loading: false, error: e.message }))
  }, [path, enabled])
  useEffect(() => { load() }, [load])
  return { ...s, reload: load }
}
