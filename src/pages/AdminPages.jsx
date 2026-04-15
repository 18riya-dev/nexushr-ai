import { useState } from 'react';
import { Building2, Users, TrendingUp, DollarSign, MessageSquare, CheckCircle, User, LogOut, Monitor, AlertTriangle, Clock } from 'lucide-react';
import { DEPARTMENTS, UNRESOLVED_QUERIES, LOGIN_SESSIONS, USERS } from '../data/mockData';

// DEPARTMENTS PAGE
export function DepartmentsPage() {
  const [selected, setSelected] = useState(null);
  const total = DEPARTMENTS.reduce((a, d) => a + d.count, 0);

  const deptUsers = selected ? USERS.filter(u => u.dept === selected.name) : [];

  return (
    <div className="page-content fade-up">
      <div style={{ marginBottom: 20 }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, marginBottom: 4 }}>Departments</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>8 departments · {total} total employees · ₹{(DEPARTMENTS.reduce((a, d) => a + d.budget, 0) / 10000000).toFixed(1)}Cr total budget</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14, marginBottom: 20 }}>
        {DEPARTMENTS.map(d => (
          <div key={d.name} className="card" style={{ cursor: 'pointer', border: selected?.name === d.name ? `1px solid ${d.color}` : undefined }}
            onClick={() => setSelected(selected?.name === d.name ? null : d)}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <div style={{ width: 38, height: 38, borderRadius: 10, background: `${d.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Building2 size={18} style={{ color: d.color }} />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 14 }}>{d.name}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{d.openRoles} open roles</div>
              </div>
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 800, color: d.color, marginBottom: 4 }}>{d.count}</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 10 }}>employees</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, marginBottom: 8 }}>
              <span style={{ color: 'var(--text-muted)' }}>Avg Tenure</span>
              <span style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>{d.avgTenure}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, marginBottom: 10 }}>
              <span style={{ color: 'var(--text-muted)' }}>Budget</span>
              <span style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>₹{(d.budget / 10000000).toFixed(1)}Cr</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${(d.count / total) * 100}%`, background: d.color }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: 'var(--text-muted)', marginTop: 4 }}>
              <span>{((d.count / total) * 100).toFixed(1)}% of workforce</span>
              <span style={{ color: d.headcount_change > 0 ? '#10b981' : d.headcount_change < 0 ? '#ef4444' : 'var(--text-muted)' }}>
                {d.headcount_change > 0 ? '↑' : d.headcount_change < 0 ? '↓' : '—'} {Math.abs(d.headcount_change)} this quarter
              </span>
            </div>
          </div>
        ))}
      </div>

      {selected && (
        <div className="card fade-up">
          <div className="card-header">
            <div className="card-title" style={{ color: selected.color }}>{selected.name} — Team Members</div>
            <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{deptUsers.length} shown</span>
          </div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Name</th><th>Level</th><th>Role</th><th>Rating</th><th>Tenure</th><th>Queries</th><th>Last Active</th></tr></thead>
              <tbody>
                {deptUsers.map(u => (
                  <tr key={u.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div className={`avatar sm ${u.avatarColor}`}>{u.avatar}</div>
                        <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{u.name}</span>
                      </div>
                    </td>
                    <td><span className="tag" style={{ background: 'rgba(99,102,241,0.1)', color: 'var(--accent)' }}>{u.level}</span></td>
                    <td><span className={`badge ${u.role === 'Admin' ? 'red' : u.role === 'HR Manager' ? 'amber' : 'gray'}`} style={{ fontSize: 10 }}>{u.role}</span></td>
                    <td><span className={`badge ${u.rating === 'Outstanding' ? 'green' : u.rating === 'Exceeds Expectations' ? 'blue' : 'gray'}`} style={{ fontSize: 10 }}>{u.rating}</span></td>
                    <td>{u.tenure}</td>
                    <td style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent)' }}>{u.queries}</td>
                    <td style={{ color: 'var(--text-muted)', fontSize: 12 }}>{u.lastActive}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

// UNRESOLVED QUERIES PAGE
export function UnresolvedPage() {
  const [queries, setQueries] = useState(UNRESOLVED_QUERIES);
  const [filterPriority, setFilterPriority] = useState('All');
  const [filterCat, setFilterCat] = useState('All');

  const categories = ['All', ...new Set(UNRESOLVED_QUERIES.map(q => q.category))];
  const filtered = queries.filter(q => {
    return (filterPriority === 'All' || q.priority === filterPriority) &&
      (filterCat === 'All' || q.category === filterCat);
  });

  const resolve = (id) => setQueries(prev => prev.filter(q => q.id !== id));

  return (
    <div className="page-content fade-up">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
        <div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, marginBottom: 4 }}>Unresolved Queries</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>Queries requiring human HR intervention</p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <span className="badge red">{queries.filter(q => q.priority === 'high').length} High</span>
          <span className="badge amber">{queries.filter(q => q.priority === 'medium').length} Medium</span>
          <span className="badge gray">{queries.filter(q => q.priority === 'low').length} Low</span>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 12, marginBottom: 18 }}>
        <select className="form-input" style={{ width: 'auto' }} value={filterPriority} onChange={e => setFilterPriority(e.target.value)}>
          {['All', 'high', 'medium', 'low'].map(p => <option key={p} value={p}>{p === 'All' ? 'All Priorities' : p.charAt(0).toUpperCase() + p.slice(1)}</option>)}
        </select>
        <select className="form-input" style={{ width: 'auto' }} value={filterCat} onChange={e => setFilterCat(e.target.value)}>
          {categories.map(c => <option key={c}>{c === 'All' ? 'All Categories' : c}</option>)}
        </select>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {filtered.map(q => (
          <div key={q.id} className="card" style={{ borderLeft: `3px solid ${q.priority === 'high' ? 'var(--accent-red)' : q.priority === 'medium' ? 'var(--accent-amber)' : 'var(--border)'}` }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)' }}>{q.id}</span>
                  <span className={`badge ${q.priority === 'high' ? 'red' : q.priority === 'medium' ? 'amber' : 'gray'}`} style={{ fontSize: 10 }}>
                    {q.priority.toUpperCase()}
                  </span>
                  <span className="badge blue" style={{ fontSize: 10 }}>{q.category}</span>
                  <span style={{ marginLeft: 'auto', fontSize: 11, color: 'var(--text-muted)' }}>
                    <Clock size={11} style={{ display: 'inline', marginRight: 4 }} />{q.time}
                  </span>
                </div>
                <p style={{ fontSize: 13, color: 'var(--text-primary)', marginBottom: 8, lineHeight: 1.5 }}>{q.query}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 12, color: 'var(--text-muted)' }}>
                  <span><b style={{ color: 'var(--text-secondary)' }}>{q.user}</b> · {q.dept}</span>
                  {q.assigned && <span style={{ color: 'var(--accent-green)' }}>✓ Assigned to {q.assigned}</span>}
                  {!q.assigned && <span style={{ color: 'var(--accent-amber)' }}>⚠ Unassigned</span>}
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                <button className="btn btn-secondary btn-sm">Assign</button>
                <button className="btn btn-primary btn-sm" onClick={() => resolve(q.id)}>
                  <CheckCircle size={12} /> Resolve
                </button>
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="empty-state">
            <CheckCircle size={40} style={{ margin: '0 auto 12px', opacity: 0.3, display: 'block' }} />
            <p>All queries resolved! 🎉</p>
          </div>
        )}
      </div>
    </div>
  );
}

// LOGIN SESSIONS PAGE
export function SessionsPage() {
  return (
    <div className="page-content fade-up">
      <div style={{ marginBottom: 20 }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, marginBottom: 4 }}>Login Sessions</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>Real-time session monitoring and access audit log</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14, marginBottom: 20 }}>
        {[
          { label: 'Active Sessions', value: LOGIN_SESSIONS.filter(s => s.status === 'active').length, color: 'var(--accent-green)' },
          { label: 'Total Today', value: LOGIN_SESSIONS.length, color: 'var(--accent)' },
          { label: 'Avg Duration', value: '1h 12m', color: 'var(--accent-cyan)' },
          { label: 'Queries / Session', value: '3.4', color: 'var(--accent-amber)' },
        ].map(s => (
          <div key={s.label} className="card">
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 800, color: s.color }}>{s.value}</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="card-header">
          <div className="card-title">Session Log</div>
          <span className="badge green" style={{ fontSize: 10 }}>● Live</span>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Employee</th>
                <th>Department</th>
                <th>Device</th>
                <th>IP Address</th>
                <th>Login Time</th>
                <th>Duration</th>
                <th>Queries</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {LOGIN_SESSIONS.map(s => {
                const user = USERS.find(u => u.name === s.user);
                return (
                  <tr key={s.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div className={`avatar sm ${user?.avatarColor || ''}`}>{user?.avatar || s.user[0]}</div>
                        <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{s.user}</span>
                      </div>
                    </td>
                    <td>{s.dept}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                        <Monitor size={12} style={{ color: 'var(--text-muted)' }} />
                        <span style={{ fontSize: 12 }}>{s.device}</span>
                      </div>
                    </td>
                    <td style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>{s.ip}</td>
                    <td style={{ fontSize: 12 }}>{s.loginTime}</td>
                    <td style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>{s.duration}</td>
                    <td style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent)' }}>{s.queries}</td>
                    <td>
                      <span className={`badge ${s.status === 'active' ? 'green' : 'gray'}`} style={{ fontSize: 10 }}>
                        {s.status === 'active' ? '● Active' : 'Ended'}
                      </span>
                    </td>
                    <td>
                      {s.status === 'active' && (
                        <button className="btn btn-danger btn-sm" style={{ fontSize: 11, padding: '4px 9px' }}>
                          <LogOut size={11} /> Terminate
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
