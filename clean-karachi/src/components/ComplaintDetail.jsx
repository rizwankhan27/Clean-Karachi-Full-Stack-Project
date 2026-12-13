import { useState } from 'react'
import { Check, X } from 'lucide-react'
import { api, useApi, file } from '../api.js'
import Async from './Async.jsx'
import { STATUSES } from '../data.js'
export default function ComplaintDetail({ id, role, onChanged, onClose }) {
  const q = useApi('/complaints/' + id)
  const auth = useApi(role === 'admin' ? '/admin/authorities' : null, role === 'admin')
  const [st, setSt] = useState('In Progress'); const [note, setNote] = useState(''); const [to, setTo] = useState(''); const [err, setErr] = useState('')
  const act = async (fn) => { try { setErr(''); await fn(); q.reload(); onChanged?.() } catch (e) { setErr(e.message) } }
  const patch = (status, n) => act(() => api(`/complaints/${id}/status`, { method: 'PATCH', body: { status, note: n } }))
  const upload = (e) => { const f = e.target.files[0]; if (!f) return; const fd = new FormData(); fd.append('photo', f); act(() => api(`/complaints/${id}/evidence`, { method: 'POST', form: fd })) }
  return (<section className="card detail" aria-label="Complaint details"><Async s={q}>{c => {
    const steps = STATUSES.slice(0, 6), idx = STATUSES.indexOf(c.status)
    const at = (s) => c.history.find(h => h.status === s)?.at
    const done = (i) => !!at(steps[i]) || (c.status !== 'Reopened' && i <= idx)
    return (<>
      <div className="between"><h3>{c.ref}: {c.title}</h3><button className="icon-btn" onClick={onClose} aria-label="Close"><X /></button></div>
      <p className="note">{c.category} · {c.area} · {new Date(c.createdAt).toLocaleDateString()}{c.assignedTo && ' · Assigned to ' + c.assignedTo.name}</p>
      <p>{c.description}</p>
      <ol className="timeline">{steps.map((s, i) => <li key={s} className={done(i) ? 'done' : ''}><span className="dot">{done(i) && <Check size={14} />}</span><span className="sm">{s}{at(s) && <small>{new Date(at(s)).toLocaleDateString()}</small>}</span></li>)}</ol>
      {c.status === 'Reopened' && <p className="ok">This complaint was reopened by the citizen.</p>}
      <div className="grid2">
        <div><h4>Citizen photo</h4><div className="ph">{c.photo ? <img src={file(c.photo)} alt="Citizen upload" /> : 'No photo'}</div></div>
        <div><h4>Action evidence</h4><div className="ph">{c.evidence?.length ? c.evidence.map(p => <img key={p} src={file(p)} alt="Action evidence" />) : 'No evidence yet'}</div></div></div>
      <h4>Status history</h4><ul>{c.history.map((h, i) => <li key={i}>{h.status}{h.note ? ': ' + h.note : ''} · {new Date(h.at).toLocaleString()}{h.by?.name ? ' · ' + h.by.name : ''}</li>)}</ul>
      {err && <div className="ok" role="alert">{err}</div>}
      {role === 'citizen' && c.status === 'Resolved' && <div className="row"><button className="btn btn-solid" onClick={() => patch('Citizen Verified', 'Verified by citizen')}>Confirm resolved</button><button className="btn" onClick={() => patch('Reopened', 'Reopened by citizen')}>Reopen</button></div>}
      {role === 'authority' && <div className="form"><label>Update status<select value={st} onChange={e => setSt(e.target.value)}><option>In Progress</option><option>Resolved</option></select></label>
        <label>Update note<input value={note} onChange={e => setNote(e.target.value)} placeholder="What was done?" /></label>
        <button className="btn btn-solid" onClick={() => { patch(st, note); setNote('') }}>Save update</button>
        <label>Upload action evidence<input type="file" accept="image/*" onChange={upload} /></label></div>}
      {role === 'admin' && <div className="form">
        {c.status === 'Submitted' && <button className="btn" onClick={() => patch('Under Review', 'Reviewed by central team')}>Mark as Under Review</button>}
        <label>Assign to authority<select value={to} onChange={e => setTo(e.target.value)}><option value="">Choose authority</option>{(auth.data || []).map(a => <option key={a._id} value={a._id}>{a.name}</option>)}</select></label>
        {auth.data && auth.data.length === 0 && <p className="note">No approved authority accounts yet. Approve one in Account Approval.</p>}
        <button className="btn btn-solid" disabled={!to} onClick={() => act(() => api(`/complaints/${id}/assign`, { method: 'PATCH', body: { authorityId: to, note: 'Assigned by Super Admin' } }))}>Assign complaint</button></div>}
    </>)
  }}</Async></section>)
}
