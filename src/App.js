import { useState } from 'react';
import './index.css';
import LoginPage from './components/LoginPage';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import ChatPage from './pages/ChatPage';
import AnalyticsPage from './pages/AnalyticsPage';
import EmployeesPage from './pages/EmployeesPage';
import { DepartmentsPage, UnresolvedPage, SessionsPage } from './pages/AdminPages';
import { KnowledgePage, SettingsPage } from './pages/ConfigPages';
import { UNRESOLVED_QUERIES } from './data/mockData';
import { Bell, Search, HelpCircle } from 'lucide-react';

const PAGE_TITLES = {
  dashboard: 'Dashboard',
  chat: 'AI Assistant',
  analytics: 'Analytics',
  employees: 'Employees',
  departments: 'Departments',
  unresolved: 'Unresolved Queries',
  sessions: 'Login Sessions',
  knowledge: 'Knowledge Base',
  settings: 'Settings',
};

export default function App() {
  const [session, setSession] = useState(null);
  const [page, setPage] = useState('dashboard');
  const [notifOpen, setNotifOpen] = useState(false);

  if (!session) return <LoginPage onLogin={setSession} />;

  const isAdmin = session.role === 'Admin' || session.role === 'HR Manager';
  const currentPage = (!isAdmin && ['employees', 'departments', 'unresolved', 'sessions', 'knowledge', 'settings'].includes(page)) ? 'dashboard' : page;

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard': return <Dashboard currentUser={session.user} />;
      case 'chat': return <ChatPage currentUser={session.user} />;
      case 'analytics': return <AnalyticsPage />;
      case 'employees': return <EmployeesPage />;
      case 'departments': return <DepartmentsPage />;
      case 'unresolved': return <UnresolvedPage />;
      case 'sessions': return <SessionsPage />;
      case 'knowledge': return <KnowledgePage />;
      case 'settings': return <SettingsPage />;
      default: return <Dashboard currentUser={session.user} />;
    }
  };

  return (
    <div className="app-layout">
      <Sidebar
        currentPage={currentPage}
        onNavigate={setPage}
        currentUser={session.user}
        onLogout={() => setSession(null)}
        unresolvedCount={UNRESOLVED_QUERIES.length}
      />
      <div className="main-content">
        <header className="topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <h1 className="page-title">{PAGE_TITLES[currentPage]}</h1>
            {currentPage !== 'chat' && (
              <span style={{ fontSize: 11, color: 'var(--text-muted)', background: 'var(--bg-elevated)', border: '1px solid var(--border)', borderRadius: 6, padding: '3px 8px' }}>
                {new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
              </span>
            )}
          </div>
          <div className="topbar-actions">
            <div style={{ position: 'relative' }}>
              <div className="icon-btn" onClick={() => setNotifOpen(v => !v)}>
                <Bell size={16} />
                <span className="notif-dot" />
              </div>
              {notifOpen && (
                <div style={{
                  position: 'absolute', right: 0, top: 44,
                  width: 300, background: 'var(--bg-elevated)',
                  border: '1px solid var(--border)', borderRadius: 12,
                  padding: 16, zIndex: 200, boxShadow: 'var(--shadow)',
                }}>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 13, marginBottom: 12 }}>Notifications</div>
                  {[
                    { title: 'Q-2891 escalated', sub: 'High priority · 2h ago', color: 'var(--accent-red)' },
                    { title: 'Leave request pending', sub: 'Rohan Verma · 4h ago', color: 'var(--accent-amber)' },
                    { title: 'KB document updated', sub: 'Onboarding Handbook · 1d ago', color: 'var(--accent)' },
                  ].map((n, i) => (
                    <div key={i} style={{ display: 'flex', gap: 10, padding: '9px 0', borderBottom: i < 2 ? '1px solid var(--border)' : 'none' }}>
                      <div style={{ width: 8, height: 8, borderRadius: '50%', background: n.color, marginTop: 5, flexShrink: 0 }} />
                      <div>
                        <div style={{ fontSize: 13, color: 'var(--text-primary)', fontWeight: 500 }}>{n.title}</div>
                        <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{n.sub}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="icon-btn">
              <HelpCircle size={16} />
            </div>
            <div className={`avatar sm ${session.user.avatarColor}`} style={{ cursor: 'pointer' }}>
              {session.user.avatar}
            </div>
          </div>
        </header>

        {currentPage === 'chat' ? renderPage() : (
          <div style={{ flex: 1, overflowY: 'auto' }}>
            {renderPage()}
          </div>
        )}
      </div>
    </div>
  );
}
