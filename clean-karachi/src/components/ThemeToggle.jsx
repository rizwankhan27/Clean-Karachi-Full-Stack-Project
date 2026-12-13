import { useState } from 'react'
import { Sun, Moon } from 'lucide-react'
export default function ThemeToggle() {
  const [d, setD] = useState(document.documentElement.dataset.theme === 'dark')
  const flip = () => { const n = d ? 'light' : 'dark'; document.documentElement.dataset.theme = n; try { localStorage.setItem('ck-theme', n) } catch {} setD(!d) }
  return <button className="icon-btn theme" onClick={flip} aria-label={d ? 'Switch to day mode' : 'Switch to night mode'}>{d ? <Sun size={20} /> : <Moon size={20} />}</button>
}
