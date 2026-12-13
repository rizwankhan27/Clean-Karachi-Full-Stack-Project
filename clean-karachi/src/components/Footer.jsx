import Brand from './Brand.jsx'
export default function Footer() {
  return (<footer className="footer"><div className="wrap foot-grid">
    <div><Brand light /><p>A Cleaner City. A Better Pakistan.</p></div>
    <div><h4>Explore</h4><a href="/#about">About</a><a href="/#problems">Problems</a><a href="/#how">How It Works</a><a href="/#campaigns">Campaigns</a></div>
    <div><h4>Portals</h4><a href="/login/citizen">Citizen</a><a href="/login/authority">Authority</a><a href="/login/organization">Organization</a></div>
    <div><h4>Focus areas</h4><span>Garbage Management</span><span>Waterlogging &amp; Drainage</span></div>
  </div><div className="wrap copy">Frontend demo. All data shown is sample data.</div></footer>)
}
