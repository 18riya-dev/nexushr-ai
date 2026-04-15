import { Users, MessageSquare, CheckCircle, Clock, TrendingUp, AlertTriangle, Activity, Zap } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { QUERY_VOLUME, CATEGORY_BREAKDOWN, DEPARTMENTS, UNRESOLVED_QUERIES, USERS } from '../data/mockData';

const STAT_CARDS = [
  { label: 'Total Employees', value: '442', change: '+18', up: true, icon: Users, color: '#6366f1', bg: 'rgba(99,102,241,0.1)' },
  { label: 'Queries This Week', value: '1,890', change: '+16.7%', up: true, icon: MessageSquare, color: '#10b981', bg: 'rgba(16,185,129,0.1)' },
  { label: 'Resolution Rate', value: '94.2%', change: '+0.8%', up: true, icon: CheckCircle, color: '#06b6d4', bg: 'rgba(6,182,212,0.1)' },
  { label: 'Avg Response', value: '1.3s', change: '-0.2s', up: true, icon: Zap, color: '#f59e0b', bg: 'rgba(245,158,11,0.1)' },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)', borderRadius: 8, padding: '10px 14px', fontSize: 12 }}>
      <p style={{ color: 'var(--text-muted)', marginBottom: 6 }}>{label}</p>
      {payload.map(p => (
        <p key={p.name} style={{ color: p.color }}>{p.name}: <b>{p.value}</b></p>
      ))}
    </div>
  );
};

export default function Dashboard({ currentUser }) {
  const onlineUsers = USERS.filter(u => u.status === 'online').length;

  return (
    <div className="page-content fade-up">
      {/* Welcome Banner */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(99,102,241,0.15), rgba(139,92,246,0.08))',
        border: '1px solid rgba(99,102,241,0.2)',
        borderRadius: 'var(--radius)', padding: '18px 24px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        marginBottom: 24,
      }}>
        <div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700, marginBottom: 4 }}>
            Good morning, {currentUser.name.split(' ')[0]} 👋
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: 13 }}>
            {new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            &nbsp;·&nbsp; <span style={{ color: 'var(--accent-green)' }}>●</span> {onlineUsers} employees online
          </p>
        </div>
        <div style={{ display: 'flex', gap: 16, textAlign: 'center' }}>
          {[{ label: 'Unresolved', value: UNRESOLVED_QUERIES.length, color: 'var(--accent-red)' },
            { label: 'Pending Leave', value: '8', color: 'var(--accent-amber)' },
            { label: 'Open Roles', value: '34', color: 'var(--accent-cyan)' }].map(item => (
            <div key={item.label} style={{ padding: '8px 16px', background: 'var(--bg-card)', borderRadius: 10, border: '1px solid var(--border)' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 800, color: item.color }}>{item.value}</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{item.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Stat Cards */}
      <div className="stats-grid">
        {STAT_CARDS.map((s, i) => {
          const Icon = s.icon;
          return (
            <div key={i} className="stat-card" style={{ '--stat-color': s.color, '--stat-bg': s.bg }}>
              <div className="stat-icon"><Icon size={18} /></div>
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
              <span className={`stat-change ${s.up ? 'up' : 'down'}`}>
                {s.up ? '↑' : '↓'} {s.change}
              </span>
            </div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid-2-1">
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Query Volume Trend</div>
              <div className="card-subtitle">Weekly queries, resolutions & escalations</div>
            </div>
            <span className="badge green">Live</span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={QUERY_VOLUME} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
              <defs>
                <linearGradient id="gQ" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gR" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="week" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="queries" name="Queries" stroke="#6366f1" strokeWidth={2} fill="url(#gQ)" />
              <Area type="monotone" dataKey="resolved" name="Resolved" stroke="#10b981" strokeWidth={2} fill="url(#gR)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <div className="card-header">
            <div className="card-title">Query Categories</div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {CATEGORY_BREAKDOWN.map(c => (
              <div key={c.name}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4 }}>
                  <span style={{ color: 'var(--text-secondary)' }}>{c.name}</span>
                  <span style={{ color: c.color, fontWeight: 600 }}>{c.value}%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${c.value}%`, background: c.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Departments + Unresolved */}
      <div className="grid-2">
        <div className="card">
          <div className="card-header">
            <div className="card-title">Department Overview</div>
            <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>442 total employees</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {DEPARTMENTS.map(d => (
              <div key={d.name} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: d.color, flexShrink: 0 }} />
                <span style={{ flex: 1, fontSize: 13, color: 'var(--text-secondary)' }}>{d.name}</span>
                <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{d.count}</span>
                <span style={{ fontSize: 11, color: d.headcount_change > 0 ? 'var(--accent-green)' : d.headcount_change < 0 ? 'var(--accent-red)' : 'var(--text-muted)' }}>
                  {d.headcount_change > 0 ? '+' : ''}{d.headcount_change}
                </span>
                <div style={{ width: 60 }}>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${(d.count / 442) * 100}%`, background: d.color }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div className="card-title">Unresolved Queries</div>
            <span className="badge red">{UNRESOLVED_QUERIES.length} open</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {UNRESOLVED_QUERIES.slice(0, 5).map(q => (
              <div key={q.id} style={{ padding: '10px 12px', background: 'var(--bg-elevated)', borderRadius: 8, border: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>{q.id}</span>
                  <span className={`badge ${q.priority === 'high' ? 'red' : q.priority === 'medium' ? 'amber' : 'gray'}`} style={{ fontSize: 10 }}>
                    {q.priority}
                  </span>
                  <span className="badge blue" style={{ fontSize: 10 }}>{q.category}</span>
                  <span style={{ marginLeft: 'auto', fontSize: 11, color: 'var(--text-muted)' }}>{q.time}</span>
                </div>
                <p style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                  <b style={{ color: 'var(--text-primary)' }}>{q.user}</b> · {q.query.substring(0, 60)}...
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Activity Feed */}
      <div className="card">
        <div className="card-header">
          <div className="card-title">Live Activity Feed</div>
          <span className="badge green" style={{ fontSize: 10 }}>● Real-time</span>
        </div>
        <div style={{ display: 'flex', gap: 16, overflowX: 'auto', paddingBottom: 4 }}>
          {[
            { icon: '💬', text: 'Arjun asked about leave balance', time: '2m ago', color: '#6366f1' },
            { icon: '✅', text: 'Query Q-2850 resolved by AI', time: '4m ago', color: '#10b981' },
            { icon: '🔔', text: 'Q-2876 escalated to Priya', time: '8m ago', color: '#f59e0b' },
            { icon: '👤', text: 'Vivek logged in from Chrome', time: '12m ago', color: '#06b6d4' },
            { icon: '📄', text: 'KB: Onboarding Handbook updated', time: '18m ago', color: '#8b5cf6' },
            { icon: '⚠️', text: 'Q-2891 flagged high priority', time: '22m ago', color: '#ef4444' },
          ].map((item, i) => (
            <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', padding: '10px 14px', background: 'var(--bg-elevated)', borderRadius: 10, border: '1px solid var(--border)', minWidth: 220, flexShrink: 0 }}>
              <span style={{ fontSize: 16 }}>{item.icon}</span>
              <div>
                <p style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 3 }}>{item.text}</p>
                <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>{item.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
