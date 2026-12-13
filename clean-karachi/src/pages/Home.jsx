import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Trash2, Droplets, Megaphone } from 'lucide-react'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import PortalCard from '../components/PortalCard.jsx'
import StatCard from '../components/StatCard.jsx'
import { ROLES } from '../data.js'
const rv = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: .5 } }
const steps = [['Report', 'Citizen submits a complaint with a photo.'], ['Review', 'The central team checks the details.'], ['Assign', 'The complaint goes to the right authority.'], ['Action', 'The authority fixes the issue and uploads evidence.'], ['Verify', 'The citizen confirms or reopens it.']]
function Art() {
  return (<svg viewBox="0 0 400 320" className="art" role="img" aria-label="Illustration of a clean city street with a tree and raindrops">
    <circle cx="300" cy="70" r="36" fill="#fff" opacity=".9" />
    <g fill="#fff" opacity=".22"><rect x="30" y="140" width="60" height="140" /><rect x="100" y="100" width="70" height="180" /><rect x="180" y="150" width="55" height="130" /></g>
    <rect y="270" width="400" height="50" fill="#fff" opacity=".12" />
    <g className="sway"><rect x="300" y="190" width="10" height="80" fill="#fff" /><circle cx="305" cy="170" r="42" fill="#fff" opacity=".9" /><circle cx="280" cy="195" r="26" fill="#fff" opacity=".7" /></g>
    <g fill="#fff" className="drops"><path d="M60 40q8 14 0 20q-8-6 0-20z" /><path d="M120 20q8 14 0 20q-8-6 0-20z" /><path d="M200 50q8 14 0 20q-8-6 0-20z" /></g></svg>)
}
export default function Home() {
  const portals = Object.entries(ROLES).filter(([, r]) => !r.hidden)
  return (<><Navbar />
    <section className="hero"><div className="wrap hero-grid"><div>
      <h1>A Cleaner City. A Better Pakistan.</h1>
      <p>A community-powered environmental platform connecting citizens, authorities and organizations to report local environmental problems and coordinate practical solutions.</p>
      <div className="row"><Link className="btn btn-light" to="/login/citizen">Report an Issue</Link><a className="btn btn-ghost" href="#campaigns">Explore Campaigns</a></div></div><Art /></div></section>
    <section id="about" className="sec wrap"><motion.div {...rv}><h2>Environmental Reporting &amp; Management Platform</h2>
      <p className="lead">Clean Karachi – Clean Pakistan gives residents a simple way to report garbage and drainage problems, gives authorities one place to act on them, and lets organizations organize community cleanups.</p></motion.div><div className="grid3" style={{ marginTop: '1.5rem' }}>{[['Citizens', 'Report problems and follow progress.'], ['Authorities', 'Receive assigned complaints and act on them.'], ['Organizations', 'Lead cleanup campaigns with volunteers.']].map(([t, d]) => <div className="card" key={t}><h3>{t}</h3><p>{d}</p></div>)}</div></section>
    <section id="problems" className="sec alt"><div className="wrap"><h2>Two problems. One focus.</h2><div className="grid2">
      {[[Trash2, 'Garbage Management', ['Overflowing garbage', 'Uncollected waste', 'Illegal dumping', 'Waste accumulation']], [Droplets, 'Waterlogging & Drainage', ['Standing rainwater', 'Blocked drains', 'Waterlogged streets', 'Drainage problems']]].map(([I, t, l]) =>
        <motion.div {...rv} className="card prob" key={t}><span className="ico"><I /></span><h3>{t}</h3><ul>{l.map(x => <li key={x}>{x}</li>)}</ul></motion.div>)}</div></div></section>
    <section id="how" className="sec wrap"><h2>How It Works</h2><ol className="steps">{steps.map(([s, d], i) => <motion.li {...rv} key={s}><span>{i + 1}</span>{s}<small>{d}</small></motion.li>)}</ol></section>
    <section id="campaigns" className="sec alt"><div className="wrap"><h2>Community Campaigns</h2>
      <p className="lead">NGOs, universities, private organizations and volunteer groups can plan cleanup campaigns, recruit volunteers and share progress evidence.</p><div className="grid2">{[['NGOs', 'Run neighbourhood cleanups and awareness drives.'], ['Universities', 'Mobilize student societies for campus and city drives.'], ['Private organizations', 'Support drives through teams and resources.'], ['Volunteer groups', 'Join campaigns and share progress evidence.']].map(([t, d]) => <motion.div {...rv} className="card" key={t}><span className="ico"><Megaphone /></span><h3>{t}</h3><p>{d}</p></motion.div>)}</div></div></section>
    <section className="sec wrap"><h2>Impact <small className="tag">SAMPLE DATA</small></h2><div className="grid4">
      {[['Reports filed', 642], ['Resolved', 410], ['Campaigns', 20], ['Volunteers', 320]].map(([l, v]) => <StatCard key={l} label={l} value={v} />)}</div>
      <p className="note">Illustrative figures only. Not real operational results.</p></section>
    <section id="portals" className="sec alt"><div className="wrap"><h2>Choose Your Portal</h2><div className="grid3">{portals.map(([id, r]) => <PortalCard key={id} id={id} role={r} />)}</div>
      <p className="note">Platform management happens in a separate central workspace. <Link to="/login/admin">Admin sign in</Link></p></div></section>
    <section className="cta"><h2>Help build a cleaner community.</h2><Link className="btn btn-light" to="/login/citizen">Get started</Link></section>
    <Footer /></>)
}
