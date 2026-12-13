import { useState } from 'react'
import { Trash2, Check, X } from 'lucide-react'
export default function Manage({ items, mode, label }) {
  const [list, setList] = useState(items.map(([t, d]) => ({ t, d, s: '' })))
  const [t, setT] = useState(''); const [d, setD] = useState('')
  const set = (i, s) => setList(list.map((x, j) => j === i ? { ...x, s } : x))
  const add = (e) => { e.preventDefault(); if (!t) return; setList([{ t, d: d || 'Demo entry', s: '' }, ...list]); setT(''); setD('') }
  return (<>
    {mode === 'add' && <form className="card form" onSubmit={add}><h3>Add {label}</h3>
      <label>Name<input value={t} onChange={e => setT(e.target.value)} required /></label>
      <label>Details<input value={d} onChange={e => setD(e.target.value)} placeholder="e.g. 6 members" /></label>
      <button className="btn btn-solid">Add {label}</button></form>}
    <div className="list" style={{ marginTop: '1rem' }}>{list.length === 0 && <p className="note">Nothing here yet. Add the first {label}.</p>}
      {list.map((x, i) => <div className={'card item between' + (mode === 'notify' && x.s ? ' read' : '')} key={x.t + i}>
        <div><h3>{x.t}</h3><p>{x.d}{x.s && ' · ' + x.s}</p></div>
        {mode === 'add' && <button className="icon-btn" aria-label="Remove" onClick={() => setList(list.filter((_, j) => j !== i))}><Trash2 size={18} /></button>}
        {mode === 'approve' && !x.s && <div className="row" style={{ margin: 0 }}><button className="btn btn-solid btn-sm" onClick={() => set(i, 'Approved')}><Check size={14} />Approve</button><button className="btn btn-sm" onClick={() => set(i, 'Rejected')}><X size={14} />Reject</button></div>}
        {mode === 'notify' && !x.s && <button className="btn btn-sm" onClick={() => set(i, 'Read')}>Mark as read</button>}
      </div>)}</div></>)
}
export function Settings() {
  const [on, setOn] = useState({ email: true, approval: true, public: false })
  const rows = [['email', 'Email notifications (placeholder)'], ['approval', 'Require approval for authority and organization accounts'], ['public', 'Show public impact page']]
  return (<div className="card form">{rows.map(([k, l]) => <label className="between" key={k}>{l}<input type="checkbox" style={{ width: 'auto' }} checked={on[k]} onChange={() => setOn({ ...on, [k]: !on[k] })} /></label>)}
    <p className="note">Settings are demo only until the backend is connected.</p></div>)
}
