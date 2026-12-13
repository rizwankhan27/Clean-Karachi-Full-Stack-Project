import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import * as Icons from 'lucide-react'
export default function PortalCard({ id, role }) {
  const Icon = Icons[role.icon]
  return (<motion.article className="card portal" whileHover={{ y: -6 }}>
    <span className="ico"><Icon /></span><h3>{role.name} Portal</h3><p>{role.desc}</p>
    <ul>{role.features.map(f => <li key={f}><Icons.Check size={14} />{f}</li>)}</ul>
    <Link className="btn btn-solid" to={'/login/' + id}>Access {role.name} Portal</Link></motion.article>)
}
