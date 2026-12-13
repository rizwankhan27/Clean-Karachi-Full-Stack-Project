import { useEffect, useState } from 'react'
export default function StatCard({ label, value }) {
  const [n, setN] = useState(0)
  useEffect(() => { let f, s; const t = (ts) => { s ??= ts; const p = Math.min((ts - s) / 900, 1); setN(Math.round(value * p)); if (p < 1) f = requestAnimationFrame(t) }; f = requestAnimationFrame(t); return () => cancelAnimationFrame(f) }, [value])
  return <div className="card stat"><strong>{n.toLocaleString()}</strong><span>{label}</span></div>
}
