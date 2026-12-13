import { useState } from 'react'
export function CampaignManager({ canCreate }) {
  const [list, setList] = useState([{ t: 'Gulshan Weekend Cleanup', c: 'Garbage Management', v: 45, p: 70 }, { t: 'Drain Clearing Drive', c: 'Waterlogging & Drainage', v: 28, p: 40 }])
  const [ok, setOk] = useState(false)
  const add = (e) => { e.preventDefault(); const f = new FormData(e.target); setList([{ t: f.get('t'), c: f.get('c'), v: +f.get('v'), p: 0 }, ...list]); setOk(true); e.target.reset() }
  return (<>{canCreate && <form className="card form" onSubmit={add}><h3>Create campaign</h3>{ok && <div className="ok">Campaign created (demo, not saved to a server).</div>}
    <label>Campaign name<input name="t" required /></label>
    <label>Focus area<select name="c" required><option>Garbage Management</option><option>Waterlogging &amp; Drainage</option></select></label>
    <label>Volunteers needed<input name="v" type="number" min="1" defaultValue="20" required /></label>
    <button className="btn btn-solid">Create campaign</button></form>}
    <div className="list" style={{ marginTop: '1rem' }}>{list.map(c => <div className="card item" key={c.t}><h3>{c.t}</h3><p>{c.c} · {c.v} volunteers (demo)</p>
      <div className="bar" role="progressbar" aria-valuenow={c.p}><i style={{ width: c.p + '%' }} /></div><small>{c.p}% progress</small></div>)}</div>
    <h3 style={{ marginTop: '1.4rem' }}>Completed campaigns</h3><div className="list">{[['Saddar Waste Drive', '60 volunteers · Completed (demo)'], ['Korangi Drain Cleaning', '35 volunteers · Completed (demo)']].map(([t, d]) => <div className="card item" key={t}><h3>{t}</h3><p>{d}</p></div>)}</div></>)
}
export function EvidenceUpload() {
  const [img, setImg] = useState(null)
  return (<div className="card form"><label>Upload project evidence<input type="file" accept="image/*" onChange={e => setImg(e.target.files[0] ? URL.createObjectURL(e.target.files[0]) : null)} /></label>
    {img && <img className="preview" src={img} alt="Evidence preview" />}<p className="note">Preview only. Files are not uploaded anywhere yet.</p></div>)
}
export function ProfileForm({ name }) {
  const [ok, setOk] = useState(false)
  return (<form className="card form" onSubmit={e => { e.preventDefault(); setOk(true) }}>{ok && <div className="ok">Profile saved (demo).</div>}
    <label>Full name<input defaultValue={name + ' (Demo)'} /></label><label>Phone<input defaultValue="0300-0000000" /></label><label>Area<input defaultValue="Karachi" /></label>
    <button className="btn btn-solid">Save profile</button></form>)
}
