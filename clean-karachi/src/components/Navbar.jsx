import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import ThemeToggle from './ThemeToggle.jsx'
import Brand from './Brand.jsx'
const links = [['Home','/'],['About','/#about'],['Problems','/#problems'],['How It Works','/#how'],['Campaigns','/#campaigns']]
export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { hash, pathname } = useLocation()
  const active = (to) => pathname === '/' && (to === '/' ? !hash : to.endsWith(hash) && hash)
  return (<header className="nav"><div className="nav-in">
    <Brand />
    <button className="burger" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>{open ? <X /> : <Menu />}</button>
    <nav className={'nav-links' + (open ? ' open' : '')} onClick={() => setOpen(false)}>
      {links.map(([l, to]) => <a key={l} href={to} className={active(to) ? 'active' : ''}>{l}</a>)}
      <Link to="/login">Login</Link>
      <ThemeToggle />
      <a href="/#portals" className="btn btn-solid">Open Portal</a>
    </nav></div></header>)
}
