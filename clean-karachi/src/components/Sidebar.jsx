import { Link } from 'react-router-dom'
import * as Icons from 'lucide-react'
import { session } from '../api.js'
import Brand from './Brand.jsx'
export default function Sidebar({ role, nav, section, open, close }) {
  return (<aside className={'side' + (open ? ' open' : '')}><Brand light />
    <nav>{nav.map(([id, label, ic]) => { const I = Icons[ic]; return <Link key={id} to={`/portal/${role}/${id}`} onClick={close} className={section === id ? 'active' : ''}><I size={18} />{label}</Link> })}</nav>
    <Link to="/" className="logout" onClick={() => session.clear()}><Icons.LogOut size={18} />Logout</Link></aside>)
}
