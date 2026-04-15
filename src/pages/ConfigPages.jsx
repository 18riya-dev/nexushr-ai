import { useState } from 'react';
import { Plus, Edit2, Trash2, BookOpen, Search, Shield, Bell, Palette, Cpu, Globe } from 'lucide-react';
import { KNOWLEDGE_BASE } from '../data/mockData';

const CAT_COLORS = {
  Leave: '#6366f1', Payroll: '#10b981', Benefits: '#f59e0b',
  Attendance: '#06b6d4', Policy: '#ec4899', Training: '#f97316',
  Onboarding: '#8b5cf6', Performance: '#14b8a6',
};

export function KnowledgePage() {
  const [kb, setKb] = useState(KNOWLEDGE_BASE);
  const [filter, setFilter] = useState('All');
  const cats = ['All', ...new Set(KNOWLEDGE_BASE.map(k => k.category))];

  const filtered = kb.filter(k => filter === 'All' || k.category === filter);

  const toggleStatus = (id) => {
    setKb(prev => prev.map(k => k.id === id ? { ...k, status: k.status === 'active' ? 'draft' : 'active' } : k));
  };

  return (
    <div className="page-content fade-up">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
        <div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, marginBottom: 4 }}>Knowledge Base</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>AI policy documents powering NexusHR responses</p>
        </div>
        <button className="btn btn-primary"><Plus size={14} /> Add Document</button>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
        {cats.map(c => (
          <button key={c} onClick={() => setFilter(c)}
            className={`chip ${filter === c ? 'active' : ''}`}
            style={filter === c ? { background: 'rgba(99,102,241,0.12)', borderColor: 'var(--accent)', color: 'var(--accent)' } : {}}>
            {c}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14 }}>
        {filtered.map(k => {
          const color = CAT_COLORS[k.category] || 'var(--accent)';
          return (
            <div key={k.id} className="card" style={{ borderTop: `2px solid ${color}` }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 10 }}>
                <div style={{ width: 36, height: 36, borderRadius: 9, background: `${color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <BookOpen size={16} style={{ color }} />
                </div>
                <div style={{ display: 'flex', gap: 6 }}>
                  <span className={`badge ${k.status === 'active' ? 'green' : 'amber'}`} style={{ fontSize: 10 }}>{k.status}</span>
                </div>
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 14, marginBottom: 4 }}>{k.title}</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 10, lineHeight: 1.4 }}>{k.description}</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--text-muted)', marginBottom: 12 }}>
                <span>{k.docs} documents</span>
                <span>Updated {k.lastUpdated}</span>
              </div>
              <div style={{ display: 'flex', gap: 7 }}>
                <button className="btn btn-secondary btn-sm" style={{ flex: 1, justifyContent: 'center', fontSize: 11 }}><Edit2 size={11} /> Edit</button>
                <button className="btn btn-secondary btn-sm btn-icon" onClick={() => toggleStatus(k.id)} title="Toggle status">
                  {k.status === 'active' ? '⏸' : '▶'}
                </button>
                <button className="btn btn-danger btn-sm btn-icon"><Trash2 size={11} /></button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Stats summary */}
      <div style={{ display: 'flex', gap: 14, marginTop: 20 }}>
        {[
          { label: 'Total Documents', value: kb.reduce((a, k) => a + k.docs, 0) },
          { label: 'Active Policies', value: kb.filter(k => k.status === 'active').length },
          { label: 'Draft Policies', value: kb.filter(k => k.status === 'draft').length },
          { label: 'Categories', value: 8 },
        ].map(s => (
          <div key={s.label} className="card" style={{ flex: 1, textAlign: 'center' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 800, color: 'var(--accent)' }}>{s.value}</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// SETTINGS PAGE
export function SettingsPage() {
  const [toggles, setToggles] = useState({
    autoLearn: true, multilingual: false, voice: false,
    sso: true, auditLog: true, encryptRest: true,
    slack: false, teams: true, notifications: true,
  });

  const toggle = (key) => setToggles(prev => ({ ...prev, [key]: !prev[key] }));

  const Section = ({ title, icon: Icon, children }) => (
    <div className="card" style={{ marginBottom: 16 }}>
      <div className="card-header" style={{ marginBottom: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: 'rgba(99,102,241,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon size={15} style={{ color: 'var(--accent)' }} />
          </div>
          <div className="card-title">{title}</div>
        </div>
      </div>
      {children}
    </div>
  );

  const ToggleRow = ({ label, sub, k }) => (
    <div className="toggle-row">
      <div>
        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{label}</div>
        {sub && <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 1 }}>{sub}</div>}
      </div>
      <div className={`toggle ${toggles[k] ? 'on' : ''}`} onClick={() => toggle(k)} />
    </div>
  );

  return (
    <div className="page-content fade-up">
      <div style={{ marginBottom: 20 }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, marginBottom: 4 }}>Settings</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>Configure AI behavior, security, and integrations</p>
      </div>

      <div className="grid-2">
        <div>
          <Section title="General Configuration" icon={Cpu}>
            <div className="form-group">
              <label className="form-label">Organization Name</label>
              <input className="form-input" defaultValue="NexusCorp Pvt. Ltd." />
            </div>
            <div className="form-group">
              <label className="form-label">Support Email</label>
              <input className="form-input" defaultValue="hrbp@nexuscorp.in" />
            </div>
            <div className="form-group">
              <label className="form-label">AI Model</label>
              <select className="form-input">
                <option>Claude Sonnet 4 (claude-sonnet-4-20250514)</option>
                <option>Claude Haiku 4.5 (claude-haiku-4-5-20251001)</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Anthropic API Key</label>
              <input className="form-input" type="password" placeholder="sk-ant-api03-••••••••••••••••" />
            </div>
            <button className="btn btn-primary btn-sm">Save Configuration</button>
          </Section>

          <Section title="AI Features" icon={Palette}>
            <ToggleRow label="Auto-Learn" sub="Learn from unresolved queries to improve responses" k="autoLearn" />
            <ToggleRow label="Multilingual Support" sub="Enable Hindi, Tamil, Bengali responses" k="multilingual" />
            <ToggleRow label="Voice Input" sub="Speech-to-text for employee queries" k="voice" />
            <ToggleRow label="Push Notifications" sub="Alert HR on high-priority escalations" k="notifications" />
          </Section>
        </div>

        <div>
          <Section title="Security & Compliance" icon={Shield}>
            <ToggleRow label="SSO via Okta" sub="Single sign-on for enterprise authentication" k="sso" />
            <ToggleRow label="Audit Logging" sub="Log all admin actions for compliance" k="auditLog" />
            <ToggleRow label="AES-256 Encryption at Rest" sub="Encrypt stored query data" k="encryptRest" />
            <div className="form-group" style={{ marginTop: 14 }}>
              <label className="form-label">Session Timeout (minutes)</label>
              <input className="form-input" type="number" defaultValue={30} min={5} max={480} />
            </div>
            <div className="form-group">
              <label className="form-label">Okta Domain</label>
              <input className="form-input" placeholder="nexuscorp.okta.com" />
            </div>
          </Section>

          <Section title="Integrations" icon={Globe}>
            <ToggleRow label="Slack Integration" sub="Post AI chat summaries to Slack channels" k="slack" />
            <ToggleRow label="Microsoft Teams" sub="Embed NexusHR AI in Teams as a bot" k="teams" />
            <div className="form-group" style={{ marginTop: 14 }}>
              <label className="form-label">Webhook URL</label>
              <input className="form-input" placeholder="https://hooks.slack.com/…" />
            </div>
            <div className="form-group">
              <label className="form-label">HRIS Connector</label>
              <select className="form-input">
                <option>None (Synthetic Data)</option>
                <option>SAP SuccessFactors</option>
                <option>Workday</option>
                <option>Darwinbox</option>
                <option>BambooHR</option>
              </select>
            </div>
            <button className="btn btn-secondary btn-sm">Test Connection</button>
          </Section>
        </div>
      </div>
    </div>
  );
}
