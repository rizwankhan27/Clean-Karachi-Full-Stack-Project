import { STATUSES } from '../data.js'
export default function ComplaintTable({ rows, onSelect, selected }) {
  return (<div className="table-wrap"><table><thead><tr><th>ID</th><th>Category</th><th>Area</th><th>Date</th><th>Status</th><th></th></tr></thead>
    <tbody>{rows.map(r => <tr key={r._id} className={selected === r._id ? 'sel' : ''}><td>{r.ref}</td><td>{r.category}</td><td>{r.area}</td><td>{new Date(r.createdAt).toLocaleDateString()}</td>
      <td><span className={'pill s' + STATUSES.indexOf(r.status)}>{r.status}</span></td>
      <td>{onSelect && <button className="btn btn-sm" onClick={() => onSelect(r._id)}>View details</button>}</td></tr>)}</tbody></table></div>)
}
