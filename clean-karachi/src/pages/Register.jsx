import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Brand from '../components/Brand.jsx'
import { api, session } from '../api.js'
export default function Register() {
  const nav = useNavigate(); const [err, setErr] = useState(''); const [msg, setMsg] = useState(''); const [busy, setBusy] = useState(false)
  const go = async (e) => {
    e.preventDefault(); setErr(''); setMsg(''); const f = new FormData(e.target)
    if (f.get('password') !== f.get('p2')) return setErr('Passwords do not match.')
    setBusy(true)
    try {
      const d = await api('/auth/register', { method: 'POST', body: { name: f.get('name'), email: f.get('email'), password: f.get('password'), role: f.get('role'), area: f.get('area') } })
      if (d.token) { session.set(d.user, d.token); nav('/portal/' + d.user.role) } else setMsg(d.message)
    } catch (x) { setErr(x.message) } finally { setBusy(false) }
  }
  return (<main className="login"><form className="card login-card" onSubmit={go}><Brand /><h1>Create account</h1>
    {err && <div className="ok" role="alert">{err}</div>}{msg && <div className="ok" role="status">{msg} <Link to="/login">Back to sign in</Link></div>}
    <label>Account type<select name="role"><option value="citizen">Citizen</option><option value="authority">Authority (needs approval)</option><option value="organization">Organization (needs approval)</option></select></label>
    <label>Full name or organization name<input name="name" required /></label><label>Email<input name="email" type="email" required /></label>
    <label>Area / Neighbourhood<input name="area" /></label>
    <label>Password (min 6)<input name="password" type="password" minLength="6" required /></label><label>Confirm password<input name="p2" type="password" minLength="6" required /></label>
    <button className="btn btn-solid" disabled={busy}>{busy ? <span className="spin" /> : 'Register'}</button><p className="note">Already registered? <Link to="/login">Sign in</Link></p></form></main>)
}
