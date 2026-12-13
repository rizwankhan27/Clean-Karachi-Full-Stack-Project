import { useState } from 'react'
import { api } from '../api.js'
import { CATEGORIES } from '../data.js'
export default function ReportIssue() {
  const [img, setImg] = useState(null); const [done, setDone] = useState(null); const [busy, setBusy] = useState(false); const [err, setErr] = useState('')
  const submit = async (e) => {
    e.preventDefault(); const form = e.target; setBusy(true); setErr('')
    try { const c = await api('/complaints', { method: 'POST', form: new FormData(form) }); setDone(c.ref); setImg(null); form.reset() }
    catch (x) { setErr(x.message) } finally { setBusy(false) }
  }
  return (<form className="card form" onSubmit={submit}>
    {done && <div className="ok" role="status">Report submitted. Your complaint reference is <strong>{done}</strong>. You can track it in My Complaints.</div>}
    {err && <div className="ok" role="alert">{err}</div>}
    <label>Issue category<select name="category" required defaultValue=""><option value="" disabled>Select category</option>{CATEGORIES.map(c => <option key={c}>{c}</option>)}</select></label>
    <label>Report title<input name="title" required placeholder="e.g. Blocked drain on main road" /></label>
    <label>Area / Neighbourhood<input name="area" required placeholder="e.g. Gulshan-e-Iqbal" /></label>
    <label>Description<textarea name="description" rows="4" required /></label>
    <label>Photo (optional, max 5 MB)<input name="photo" type="file" accept="image/*" onChange={e => setImg(e.target.files[0] ? URL.createObjectURL(e.target.files[0]) : null)} /></label>
    {img && <img className="preview" src={img} alt="Selected complaint photo preview" />}
    <button className="btn btn-solid" disabled={busy}>{busy ? <span className="spin" /> : 'Submit report'}</button></form>)
}
