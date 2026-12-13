import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell, Legend } from 'recharts'
const C = ['#0B3D2E', '#5fae93']
const Bars = ({ data, x }) => <ResponsiveContainer width="100%" height={240}><BarChart data={data}><XAxis dataKey={x} fontSize={12} /><YAxis width={28} allowDecimals={false} /><Tooltip /><Bar dataKey="v" fill="#2e8b68" radius={[6, 6, 0, 0]} /></BarChart></ResponsiveContainer>
export default function Analytics({ data }) {
  if (data.campaigns) return <div className="card chart"><h3>Campaigns by status</h3><Bars x="s" data={data.campaigns.map(c => ({ s: c._id, v: c.n }))} /><p className="note">Volunteers: {data.volunteers}</p></div>
  if (!data.total) return <p className="note">No complaints yet, so there is nothing to chart.</p>
  const m = (a, k) => a.map(x => ({ [k]: x._id, v: x.n }))
  return (<div className="grid2">
    <div className="card chart"><h3>By area</h3><Bars x="a" data={m(data.byArea, 'a')} /></div>
    <div className="card chart"><h3>By category</h3><ResponsiveContainer width="100%" height={240}><PieChart><Pie data={m(data.byCategory, 'n')} dataKey="v" nameKey="n" innerRadius={50} outerRadius={80}>{data.byCategory.map((_, i) => <Cell key={i} fill={C[i % 2]} />)}</Pie><Tooltip /><Legend /></PieChart></ResponsiveContainer></div>
    <div className="card chart" style={{ gridColumn: '1/-1' }}><h3>By status</h3><Bars x="s" data={m(data.byStatus, 's')} /></div></div>)
}
