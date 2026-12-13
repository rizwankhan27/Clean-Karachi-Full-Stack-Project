import { useState } from 'react'
import { Trash2 } from 'lucide-react'
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts'
import { api, useApi, file, session } from '../api.js'
import Async from '../components/Async.jsx'
import StatCard from '../components/StatCard.jsx'
import ComplaintTable from '../components/ComplaintTable.jsx'
import ComplaintDetail from '../components/ComplaintDetail.jsx'
import Analytics from './Analytics.jsx'
import { CATEGORIES } from '../data.js'
const count = (a = [], ...n) => a.filter(x => n.includes(x._id)).reduce((s, x) => s + x.n, 0)
const useRun = (reload) => { const [err, setErr] = useState(''); return [err, async (fn) => { try { setErr(''); await fn(); reload() } catch (e) { setErr(e.message) } }] }
const Err = ({ e }) => e ? <div className="ok" role="alert">{e}</div> : null

export function ComplaintsPanel({ role, limit }) {
  const q = useApi('/complaints'); const [sel, setSel] = useState(null)
  return <Async s={q}>{rows => rows.length ? <><ComplaintTable rows={limit ? rows.slice(0, limit) : rows} onSelect={setSel} selected={sel} />
    {sel && <ComplaintDetail key={sel} id={sel} role={role} onChanged={q.reload} onClose={() => setSel(null)} />}</> : <p className="note">No complaints yet.</p>}</Async>
}
export function Overview({ role }) {
  const a = useApi('/analytics'); const st = useApi(role === 'admin' ? '/admin/stats' : null, role === 'admin'); const nt = useApi(role === 'citizen' ? '/notifications' : null, role === 'citizen')
  return <Async s={a}>{d => {
    let cards
    if (role === 'organization') cards = [['Active Campaigns', count(d.campaigns, 'Active')], ['Completed', count(d.campaigns, 'Completed')], ['Volunteers', d.volunteers], ['Planned', count(d.campaigns, 'Planned')]]
    else if (role === 'admin') cards = st.data ? [['Citizens', st.data.citizens], ['Authorities', st.data.authorities], ['Organizations', st.data.organizations], ['Complaints', st.data.complaints]] : []
    else cards = [['Total Reports', d.total], ['Pending', count(d.byStatus, 'Submitted', 'Under Review', 'Assigned', 'Reopened')], ['In Progress', count(d.byStatus, 'In Progress')], ['Resolved', count(d.byStatus, 'Resolved', 'Citizen Verified')]]
    return <><div className="grid4">{cards.map(([l, v]) => <StatCard key={l} label={l} value={v || 0} />)}</div>
      {role !== 'organization' && <>{d.monthly?.length > 0 && <div className="card chart"><h3>Reports per month</h3><ResponsiveContainer width="100%" height={220}><AreaChart data={d.monthly.map(x => ({ m: x._id, v: x.n }))}><XAxis dataKey="m" /><YAxis width={30} allowDecimals={false} /><Tooltip /><Area dataKey="v" stroke="#2e8b68" fill="#2e8b68" fillOpacity={.18} /></AreaChart></ResponsiveContainer></div>}
        <h3>Recent complaints</h3><ComplaintsPanel role={role} limit={3} /></>}
      {role === 'citizen' && nt.data && <><h3 style={{ marginTop: '1.4rem' }}>Recent activity</h3>{nt.data.length ? <ul className="card">{nt.data.slice(0, 5).map(n => <li key={n._id}>{n.text}</li>)}</ul> : <p className="note">No activity yet.</p>}</>}</>
  }}</Async>
}
export function AnalyticsSection() { const q = useApi('/analytics'); return <Async s={q}>{d => <Analytics data={d} />}</Async> }
export function Areas() {
  const q = useApi('/analytics')
  return <Async s={q}>{d => d.byArea?.length ? <div className="list">{d.byArea.map(a => <div className="card item" key={a._id}><h3>{a._id}</h3><p>{a.n} assigned complaint(s)</p></div>)}</div> : <p className="note">No assigned complaints yet, so there is no area information.</p>}</Async>
}
export function Campaigns({ role, canCreate }) {
  const q = useApi('/campaigns'); const [err, run] = useRun(q.reload)
  const add = (e) => { e.preventDefault(); const f = Object.fromEntries(new FormData(e.target)); f.volunteersNeeded = +f.volunteersNeeded; run(() => api('/campaigns', { method: 'POST', body: f })); e.target.reset() }
  const upload = (id, e) => { const f = e.target.files[0]; if (!f) return; const fd = new FormData(); fd.append('photo', f); run(() => api(`/campaigns/${id}/evidence`, { method: 'POST', form: fd })) }
  return (<><Err e={err} />
    {canCreate && <form className="card form" onSubmit={add}><h3>Create campaign</h3>
      <label>Campaign name<input name="title" required /></label>
      <label>Focus area<select name="category" required>{CATEGORIES.map(c => <option key={c}>{c}</option>)}</select></label>
      <label>Area<input name="area" /></label><label>Volunteers needed<input name="volunteersNeeded" type="number" min="1" defaultValue="20" required /></label>
      <label>Description<textarea name="description" rows="2" /></label><button className="btn btn-solid">Create campaign</button></form>}
    <Async s={q}>{rows => <div className="list" style={{ marginTop: '1rem' }}>{rows.length === 0 && <p className="note">No campaigns yet.</p>}{rows.map(c => <div className="card item" key={c._id}>
      <div className="between"><h3>{c.title}</h3>{role === 'organization' && <button className="icon-btn" aria-label="Delete" onClick={() => run(() => api('/campaigns/' + c._id, { method: 'DELETE' }))}><Trash2 size={18} /></button>}</div>
      <p>{c.category}{c.area && ' · ' + c.area} · {c.volunteersNeeded} volunteers needed{c.owner?.name && ' · ' + c.owner.name}</p>
      <div className="bar" role="progressbar" aria-valuenow={c.progress}><i style={{ width: c.progress + '%' }} /></div><small>{c.progress}% progress · {c.status}</small>
      {role === 'organization' && <div className="form" style={{ marginTop: '.8rem' }}>
        <label>Status<select value={c.status} onChange={e => run(() => api('/campaigns/' + c._id, { method: 'PATCH', body: { status: e.target.value } }))}><option>Planned</option><option>Active</option><option>Completed</option></select></label>
        <label>Progress: {c.progress}%<input type="range" min="0" max="100" defaultValue={c.progress} onMouseUp={e => run(() => api('/campaigns/' + c._id, { method: 'PATCH', body: { progress: +e.target.value } }))} onTouchEnd={e => run(() => api('/campaigns/' + c._id, { method: 'PATCH', body: { progress: +e.target.value } }))} /></label>
        <label>Upload evidence<input type="file" accept="image/*" onChange={e => upload(c._id, e)} /></label></div>}
      {role === 'admin' && <label>Review status<select value={c.status} onChange={e => run(() => api(`/campaigns/${c._id}/review`, { method: 'PATCH', body: { status: e.target.value } }))}><option>Planned</option><option>Active</option><option>Completed</option></select></label>}
      {c.evidence?.length > 0 && <div className="thumbs">{c.evidence.map(p => <img key={p} src={file(p)} alt="Campaign evidence" />)}</div>}
    </div>)}</div>}</Async></>)
}
export function Crud({ path, label, fields }) {
  const q = useApi(path); const [err, run] = useRun(q.reload)
  const add = (e) => { e.preventDefault(); const f = Object.fromEntries(new FormData(e.target)); fields.forEach(([k, , t]) => { if (t === 'number') f[k] = +f[k] }); run(() => api(path, { method: 'POST', body: f })); e.target.reset() }
  return (<><Err e={err} /><form className="card form" onSubmit={add}><h3>Add {label}</h3>
    {fields.map(([k, l, t], i) => <label key={k}>{l}<input name={k} type={t || 'text'} required={i === 0} min={t === 'number' ? 1 : undefined} defaultValue={t === 'number' ? 1 : undefined} /></label>)}<button className="btn btn-solid">Add {label}</button></form>
    <Async s={q}>{rows => <div className="list" style={{ marginTop: '1rem' }}>{rows.length === 0 && <p className="note">Nothing here yet. Add the first {label}.</p>}{rows.map(r => <div className="card item between" key={r._id}>
      <div><h3>{r[fields[0][0]]}</h3><p>{fields.slice(1).map(([k, l]) => r[k] ? `${l}: ${r[k]}` : null).filter(Boolean).join(' · ')}</p></div>
      <button className="icon-btn" aria-label="Remove" onClick={() => run(() => api(`${path}/${r._id}`, { method: 'DELETE' }))}><Trash2 size={18} /></button></div>)}</div>}</Async></>)
}
export function Notifications() {
  const q = useApi('/notifications'); const [err, run] = useRun(q.reload)
  return (<><Err e={err} /><button className="btn btn-sm" onClick={() => run(() => api('/notifications/read-all', { method: 'PATCH' }))}>Mark all as read</button>
    <Async s={q}>{rows => <div className="list" style={{ marginTop: '1rem' }}>{rows.length === 0 && <p className="note">No notifications yet.</p>}{rows.map(n => <div className={'card item between' + (n.read ? ' read' : '')} key={n._id}>
      <div><h3>{n.text}</h3><p>{new Date(n.createdAt).toLocaleString()}</p></div>{!n.read && <button className="btn btn-sm" onClick={() => run(() => api(`/notifications/${n._id}/read`, { method: 'PATCH' }))}>Mark as read</button>}</div>)}</div>}</Async></>)
}
export function UsersList({ pending }) {
  const q = useApi('/admin/users' + (pending ? '?approved=false' : '')); const [err, run] = useRun(q.reload)
  return (<><Err e={err} /><Async s={q}>{rows => <div className="list">{rows.length === 0 && <p className="note">{pending ? 'No accounts are waiting for approval.' : 'No users yet.'}</p>}{rows.map(u => <div className="card item between" key={u._id}>
    <div><h3>{u.name}</h3><p>{u.email} · {u.role}{u.area && ' · ' + u.area} · {u.approved ? 'Approved' : 'Pending approval'}</p></div>
    {u.role !== 'admin' && (u.approved ? <button className="btn btn-sm" onClick={() => run(() => api(`/admin/users/${u._id}/approve`, { method: 'PATCH', body: { approved: false } }))}>Revoke</button> : <button className="btn btn-solid btn-sm" onClick={() => run(() => api(`/admin/users/${u._id}/approve`, { method: 'PATCH', body: { approved: true } }))}>Approve</button>)}</div>)}</div>}</Async></>)
}
export function Profile() {
  const u = session.user || {}
  return <div className="card item"><h3>{u.name}</h3><p>{u.email} · {u.role}{u.area && ' · ' + u.area}</p><p className="note">Profile editing will be added later.</p></div>
}
