import { useState } from 'react';
import { Search, Plus, Filter, X, Mail, Building2, Calendar } from 'lucide-react';
import { USERS } from '../data/mockData';

export default function EmployeesPage() {
  const [search, setSearch] = useState('');
  const [filterDept, setFilterDept] = useState('All');
  const [filterRole, setFilterRole] = useState('All');
  const [selected, setSelected] = useState(null);

  const depts = ['All', ...new Set(USERS.map(u => u.dept))];
  const roles = ['All', 'Employee', 'HR Manager', 'Admin'];

  const filtered = USERS.filter(u => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());
    const matchDept = filterDept === 'All' || u.dept === filterDept;
    const matchRole = filterRole === 'All' || u.role === filterRole;
    return matchSearch && matchDept && matchRole;
  });

  const statusColor = { online: '#10b981', away: '#f59e0b', offline: '#475569' };

  return (
    <div className="page-content fade-up">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
        <div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, marginBottom: 4 }}>Employee Directory</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>{USERS.length} employees across 8 departments</p>
        </div>
        <button className="btn btn-primary">
          <Plus size={14} /> Add Employee
        </button>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 18, flexWrap: 'wrap' }}>
        <div className="search-bar">
          <Search size={14} style={{ color: 'var(--text-muted)' }} />
          <input placeholder="Search employees…" value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <select className="form-input" style={{ width: 'auto', minWidth: 140 }} value={filterDept} onChange={e => setFilterDept(e.target.value)}>
          {depts.map(d => <option key={d}>{d}</option>)}
        </select>
        <select className="form-input" style={{ width: 'auto', minWidth: 130 }} value={filterRole} onChange={e => setFilterRole(e.target.value)}>
          {roles.map(r => <option key={r}>{r}</option>)}
        </select>
        {(search || filterDept !== 'All' || filterRole !== 'All') && (
          <button className="btn btn-secondary btn-sm" onClick={() => { setSearch(''); setFilterDept('All'); setFilterRole('All'); }}>
            <X size={12} /> Clear
          </button>
        )}
        <span style={{ color: 'var(--text-muted)', fontSize: 12, alignSelf: 'center' }}>{filtered.length} results</span>
      </div>

      <div style={{ display: 'flex', gap: 20 }}>
        <div className="card" style={{ flex: 1 }}>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Employee</th>
                  <th>Department</th>
                  <th>Level</th>
                  <th>Tenure</th>
                  <th>Status</th>
                  <th>Queries</th>
                  <th>Role</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(u => (
                  <tr key={u.id} onClick={() => setSelected(u)} style={{ cursor: 'pointer' }}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div className={`avatar sm ${u.avatarColor}`}>{u.avatar}</div>
                        <div>
                          <div style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: 13 }}>{u.name}</div>
                          <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{u.email}</div>
                        </div>
                      </div>
                    </td>
                    <td>{u.dept}</td>
                    <td><span className="tag" style={{ background: 'rgba(99,102,241,0.1)', color: 'var(--accent)' }}>{u.level}</span></td>
                    <td>{u.tenure}</td>
                    <td>
                      <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                        <span style={{ width: 7, height: 7, borderRadius: '50%', background: statusColor[u.status], flexShrink: 0 }} />
                        <span style={{ fontSize: 12, textTransform: 'capitalize' }}>{u.status}</span>
                      </span>
                    </td>
                    <td style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent)' }}>{u.queries}</td>
                    <td>
                      <span className={`badge ${u.role === 'Admin' ? 'red' : u.role === 'HR Manager' ? 'amber' : 'gray'}`} style={{ fontSize: 10 }}>
                        {u.role}
                      </span>
                    </td>
                    <td>
                      <button className="btn btn-secondary btn-sm" onClick={e => { e.stopPropagation(); setSelected(u); }}>
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Employee Detail Panel */}
        {selected && (
          <div style={{ width: 280 }}>
            <div className="card" style={{ position: 'sticky', top: 80 }}>
              <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 12 }}>
                <button className="btn btn-secondary btn-sm btn-icon" onClick={() => setSelected(null)}><X size={13} /></button>
              </div>
              <div style={{ textAlign: 'center', marginBottom: 20 }}>
                <div className={`avatar lg ${selected.avatarColor}`} style={{ margin: '0 auto 12px' }}>{selected.avatar}</div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16, marginBottom: 3 }}>{selected.name}</div>
                <div style={{ color: 'var(--text-muted)', fontSize: 12 }}>{selected.email}</div>
                <div style={{ marginTop: 8, display: 'flex', gap: 6, justifyContent: 'center', flexWrap: 'wrap' }}>
                  <span className={`badge ${selected.role === 'Admin' ? 'red' : selected.role === 'HR Manager' ? 'amber' : 'blue'}`} style={{ fontSize: 10 }}>{selected.role}</span>
                  <span className="badge green" style={{ fontSize: 10 }}>{selected.rating}</span>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {[
                  { icon: <Building2 size={12} />, label: 'Department', value: selected.dept },
                  { icon: null, label: 'Level', value: selected.level },
                  { icon: <Calendar size={12} />, label: 'Tenure', value: selected.tenure },
                  { icon: null, label: 'Leave (Annual)', value: `${selected.leaveBalance.annual} days` },
                  { icon: null, label: 'Leave (Sick)', value: `${selected.leaveBalance.sick} days` },
                  { icon: null, label: 'Leave (Casual)', value: `${selected.leaveBalance.casual} days` },
                  { icon: null, label: 'CTC', value: `₹${(selected.salary / 100000).toFixed(1)}L` },
                  { icon: null, label: 'Queries', value: selected.queries },
                  { icon: null, label: 'Last Active', value: selected.lastActive },
                ].map(item => (
                  <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, padding: '6px 0', borderBottom: '1px solid var(--border)' }}>
                    <span style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 5 }}>{item.icon}{item.label}</span>
                    <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{item.value}</span>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
                <button className="btn btn-primary btn-sm" style={{ flex: 1, justifyContent: 'center' }}>Edit</button>
                <button className="btn btn-danger btn-sm" style={{ flex: 1, justifyContent: 'center' }}>Deactivate</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
