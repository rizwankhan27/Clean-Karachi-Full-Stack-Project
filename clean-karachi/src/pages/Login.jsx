import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import ThemeToggle from '../components/ThemeToggle.jsx'
import Brand from '../components/Brand.jsx'
import { api, session } from '../api.js'
import { ROLES } from '../data.js'
export default function Login() {
  const nav = useNavigate(); const { role: r } = useParams()
  const [role, setRole] = useState(ROLES[r] ? r : 'citizen'); const [err, setErr] = useState(''); const [busy, setBusy] = useState(false)
  const submit = async (e) => {
    e.preventDefault(); setErr(''); setBusy(true); const f = new FormData(e.target)
    try {
      const { token, user } = await api('/auth/login', { method: 'POST', body: { email: f.get('email'), password: f.get('password') } })
      if (user.role !== role) { setErr(`This is a ${ROLES[user.role].name} account. Choose the ${ROLES[user.role].name} tab to sign in.`); return }
      session.set(user, token); nav('/portal/' + role)
    } catch (x) { setErr(x.message) } finally { setBusy(false) }
  }
  return (<main className="login"><form className="card login-card" onSubmit={submit}>
    <Brand /><div className="between"><h1>Sign in</h1><ThemeToggle /></div>
    <div className="tabs" role="tablist">{Object.entries(ROLES).map(([id, v]) => <button type="button" key={id} className={role === id ? 'on' : ''} onClick={() => { setRole(id); setErr('') }}>{v.name}</button>)}</div>
    {err && <div className="ok" role="alert">{err}</div>}
    <label>Email<input name="email" type="email" required autoComplete="username" /></label>
    <label>Password<input name="password" type="password" required autoComplete="current-password" /></label>
    {(role === 'authority' || role === 'organization') && <p className="note">These accounts work after Super Admin approval.</p>}
    <button className="btn btn-solid" disabled={busy}>{busy ? <span className="spin" /> : `Sign in to ${ROLES[role].name} workspace`}</button>
    {role !== 'admin' && <p className="note">New here? <Link to="/register">Create an account</Link></p>}</form></main>)
}
