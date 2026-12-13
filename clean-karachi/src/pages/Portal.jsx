import { useState } from 'react'
import { useParams, Navigate } from 'react-router-dom'
import { Menu } from 'lucide-react'
import Sidebar from '../components/Sidebar.jsx'
import ThemeToggle from '../components/ThemeToggle.jsx'
import ReportIssue from './ReportIssue.jsx'
import { Settings } from './Manage.jsx'
import { Overview, ComplaintsPanel, AnalyticsSection, Areas, Campaigns, Crud, Notifications, UsersList, Profile } from './Sections.jsx'
import { session } from '../api.js'
import { ROLES } from '../data.js'
export default function Portal() {
  const { role, section = 'overview' } = useParams(); const [open, setOpen] = useState(false)
  const cfg = ROLES[role]; if (!cfg) return <Navigate to="/" />
  const user = session.user; if (!user || user.role !== role) return <Navigate to={'/login/' + role} replace />
  const title = (cfg.nav.find(n => n[0] === section) || [])[1] || 'Dashboard'
  const views = {
    overview: <Overview role={role} />, report: <ReportIssue />, complaints: <ComplaintsPanel role={role} />,
    campaigns: <Campaigns role={role} canCreate={role === 'organization'} />, evidence: role === 'organization' ? <Campaigns role={role} canCreate={false} /> : <p className="note">Upload action evidence from a complaint's details page (Assigned Complaints, then View details).</p>,
    projects: <Crud path="/projects" label="project" fields={[['title', 'Project name'], ['details', 'Details']]} />,
    teams: <Crud path="/teams" label="team" fields={[['name', 'Team name'], ['details', 'Details'], ['members', 'Members', 'number']]} />,
    volunteers: <Crud path="/volunteers" label="volunteer" fields={[['name', 'Name'], ['phone', 'Phone']]} />,
    notifications: <Notifications />, profile: <Profile />, users: <UsersList />, approvals: <UsersList pending />,
    analytics: <AnalyticsSection />, reports: <AnalyticsSection />, areas: <Areas />, settings: <Settings />,
  }
  return (<div className="portal-shell">
    <Sidebar role={role} nav={cfg.nav} section={section} open={open} close={() => setOpen(false)} />
    <main className="portal-main"><header className="dash-head">
      <button className="burger" onClick={() => setOpen(!open)} aria-label="Open menu"><Menu /></button>
      <div style={{ flex: 1 }}><h1>{title}</h1><p>{user.name} · {cfg.name} workspace</p></div><ThemeToggle /></header>
      {views[section] || <p className="note">This page does not exist.</p>}</main></div>)
}
