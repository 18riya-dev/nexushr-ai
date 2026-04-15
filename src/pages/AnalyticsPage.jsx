import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { QUERY_VOLUME, CATEGORY_BREAKDOWN, HOURLY_HEATMAP, DEPARTMENTS } from '../data/mockData';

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

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const HOURS = ['12a','1a','2a','3a','4a','5a','6a','7a','8a','9a','10a','11a'];

function heatColor(val) {
  if (val === 0) return 'var(--bg-hover)';
  if (val < 20) return 'rgba(99,102,241,0.15)';
  if (val < 60) return 'rgba(99,102,241,0.35)';
  if (val < 100) return 'rgba(99,102,241,0.6)';
  return 'rgba(99,102,241,0.9)';
}

const ATTRITION = [
  { month: 'Jul', rate: 4.2 }, { month: 'Aug', rate: 3.8 }, { month: 'Sep', rate: 5.1 },
  { month: 'Oct', rate: 3.3 }, { month: 'Nov', rate: 2.9 }, { month: 'Dec', rate: 3.5 },
  { month: 'Jan', rate: 4.8 }, { month: 'Feb', rate: 3.1 }, { month: 'Mar', rate: 2.7 },
];

const SATISFACTION = [
  { dept: 'Eng', score: 87 }, { dept: 'Mktg', score: 74 }, { dept: 'HR', score: 92 },
  { dept: 'Fin', score: 81 }, { dept: 'Prod', score: 88 }, { dept: 'Sales', score: 69 },
  { dept: 'Legal', score: 85 }, { dept: 'Ops', score: 76 },
];

export default function AnalyticsPage() {
  return (
    <div className="page-content fade-up">
      <div style={{ marginBottom: 20 }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, marginBottom: 4 }}>Analytics</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>Deep insights across HR operations, query patterns, and workforce health</p>
      </div>

      {/* KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 12, marginBottom: 20 }}>
        {[
          { label: 'Total Queries', value: '12,847', sub: 'All time' },
          { label: 'Resolved by AI', value: '94.2%', sub: 'No escalation' },
          { label: 'Avg Response', value: '1.3s', sub: 'vs 36h manual' },
          { label: 'Active Users', value: '3,241', sub: 'This month' },
          { label: 'NPS Score', value: '72', sub: '+8 vs last Q' },
          { label: 'Tokens Used', value: '8.4M', sub: 'This month' },
        ].map(k => (
          <div key={k.label} style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '14px 16px' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 800, color: 'var(--text-primary)' }}>{k.value}</div>
            <div style={{ fontSize: 11, color: 'var(--text-secondary)', fontWeight: 600, marginBottom: 2 }}>{k.label}</div>
            <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{k.sub}</div>
          </div>
        ))}
      </div>

      {/* Query Volume + Category Pie */}
      <div className="grid-2" style={{ marginBottom: 16 }}>
        <div className="card">
          <div className="card-header">
            <div className="card-title">Weekly Query Volume</div>
            <div style={{ display: 'flex', gap: 12, fontSize: 11 }}>
              <span style={{ color: '#6366f1' }}>● Total</span>
              <span style={{ color: '#10b981' }}>● Resolved</span>
              <span style={{ color: '#ef4444' }}>● Escalated</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={QUERY_VOLUME} margin={{ top: 5, right: 5, bottom: 0, left: -20 }}>
              <XAxis dataKey="week" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="resolved" name="Resolved" fill="#10b981" radius={[3,3,0,0]} />
              <Bar dataKey="escalated" name="Escalated" fill="#ef4444" radius={[3,3,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <div className="card-header">
            <div className="card-title">Query Category Distribution</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <ResponsiveContainer width={160} height={160}>
              <PieChart>
                <Pie data={CATEGORY_BREAKDOWN} cx="50%" cy="50%" innerRadius={45} outerRadius={70} dataKey="value" paddingAngle={3}>
                  {CATEGORY_BREAKDOWN.map((c, i) => (
                    <Cell key={i} fill={c.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div style={{ flex: 1 }}>
              {CATEGORY_BREAKDOWN.map(c => (
                <div key={c.name} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: c.color, flexShrink: 0 }} />
                  <span style={{ fontSize: 12, color: 'var(--text-secondary)', flex: 1 }}>{c.name}</span>
                  <span style={{ fontSize: 12, fontWeight: 600, color: c.color }}>{c.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Heatmap */}
      <div className="card" style={{ marginBottom: 16 }}>
        <div className="card-header">
          <div>
            <div className="card-title">Query Activity Heatmap</div>
            <div className="card-subtitle">Hourly query distribution by day of week</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: 'var(--text-muted)' }}>
            <span>Less</span>
            {['var(--bg-hover)', 'rgba(99,102,241,0.2)', 'rgba(99,102,241,0.45)', 'rgba(99,102,241,0.7)', 'rgba(99,102,241,0.95)'].map((c, i) => (
              <div key={i} style={{ width: 14, height: 14, borderRadius: 3, background: c }} />
            ))}
            <span>More</span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4, justifyContent: 'space-around', paddingTop: 24 }}>
            {DAYS.map(d => (
              <div key={d} style={{ fontSize: 11, color: 'var(--text-muted)', width: 28, textAlign: 'right' }}>{d}</div>
            ))}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', gap: 4, marginBottom: 4 }}>
              {HOURS.map(h => (
                <div key={h} style={{ flex: 1, fontSize: 10, color: 'var(--text-muted)', textAlign: 'center' }}>{h}</div>
              ))}
            </div>
            {HOURLY_HEATMAP.map((row, di) => (
              <div key={di} style={{ display: 'flex', gap: 4, marginBottom: 4 }}>
                {row.map((val, hi) => (
                  <div key={hi} className="has-tooltip" style={{ flex: 1, height: 28, borderRadius: 4, background: heatColor(val) }}>
                    <span className="tooltip">{DAYS[di]} {HOURS[hi]}: {val} queries</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Attrition + Satisfaction */}
      <div className="grid-2">
        <div className="card">
          <div className="card-header">
            <div className="card-title">Monthly Attrition Rate</div>
            <span className="badge amber" style={{ fontSize: 10 }}>3.4% avg</span>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <AreaChart data={ATTRITION} margin={{ top: 5, right: 5, bottom: 0, left: -25 }}>
              <defs>
                <linearGradient id="gA" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="rate" name="Attrition %" stroke="#f59e0b" strokeWidth={2} fill="url(#gA)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <div className="card-header">
            <div className="card-title">Employee Satisfaction by Dept</div>
            <span className="badge green" style={{ fontSize: 10 }}>82 avg</span>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={SATISFACTION} margin={{ top: 5, right: 5, bottom: 0, left: -25 }}>
              <XAxis dataKey="dept" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} domain={[0, 100]} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="score" name="Score" radius={[4,4,0,0]}>
                {SATISFACTION.map((s, i) => (
                  <Cell key={i} fill={s.score >= 85 ? '#10b981' : s.score >= 75 ? '#6366f1' : '#f59e0b'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
