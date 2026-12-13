export default function Async({ s, children }) {
  if (s.loading && !s.data) return <p className="note"><span className="spin dark" /> Loading…</p>
  if (s.error) return <div className="ok" role="alert">{s.error}</div>
  return s.data ? children(s.data) : null
}
