import { Link } from 'react-router-dom'
import { Leaf } from 'lucide-react'
export default function Brand({ light }) {
  return (<Link to="/" className={'brand' + (light ? ' light' : '')} aria-label="Clean Karachi – Clean Pakistan">
    <span className="brand-mark"><Leaf size={20} /></span>
    <span className="brand-text"><strong>Clean Karachi</strong><small>Clean Pakistan</small></span></Link>)
}
