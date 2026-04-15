import { LayoutDashboard, MessageSquare, Users, Building2, AlertCircle, BookOpen, LogIn, Settings, BarChart3, Shield, LogOut } from 'lucide-react';

const NAV = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, section: 'main' },
  { id: 'chat', label: 'AI Assistant', icon: MessageSquare, section: 'main', badge: null },
  { id: 'analytics', label: 'Analytics', icon: BarChart3, section: 'main' },
  { id: 'employees', label: 'Employees', icon: Users, section: 'admin', adminOnly: false },
  { id: 'departments', label: 'Departments', icon: Building2, section: 'admin' },
  { id: 'unresolved', label: 'Unresolved Queries', icon: AlertCircle, section: 'admin', badgeKey: 'unresolved', badgeColor: 'red' },
  { id: 'sessions', label: 'Login Sessions', icon: LogIn, section: 'admin' },
  { id: 'knowledge', label: 'Knowledge Base', icon: BookOpen, section: 'config' },
  { id: 'settings', label: 'Settings', icon: Settings, section: 'config' },
];

export default function Sidebar({ currentPage, onNavigate, currentUser, onLogout, unresolvedCount }) {
  const isAdmin = currentUser.role === 'Admin' || currentUser.role === 'HR Manager';

  const sections = {
    main: { label: 'Overview', items: NAV.filter(n => n.section === 'main') },
    admin: { label: 'Administration', items: NAV.filter(n => n.section === 'admin') },
    config: { label: 'Configuration', items: NAV.filter(n => n.section === 'config') },
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-mark">N</div>
        <div className="logo-text">Nexus<span>HR</span></div>
      </div>

      <nav className="sidebar-nav">
        {Object.entries(sections).map(([key, { label, items }]) => {
          const visible = items.filter(item => !item.adminOnly || isAdmin);
          if (!isAdmin && key === 'admin') {
            // Employees visible to all, rest admin only
          }
          return (
            <div key={key}>
              <div className="nav-section-label">{label}</div>
              {items.map(item => {
                if (item.adminOnly && !isAdmin) return null;
                const Icon = item.icon;
                const badge = item.badgeKey === 'unresolved' ? unresolvedCount : item.badge;
                return (
                  <div
                    key={item.id}
                    className={`nav-item ${currentPage === item.id ? 'active' : ''}`}
                    onClick={() => onNavigate(item.id)}
                  >
                    <Icon size={16} />
                    <span>{item.label}</span>
                    {badge > 0 && (
                      <span className={`nav-badge ${item.badgeColor || ''}`}>{badge}</span>
                    )}
                  </div>
                );
              })}
            </div>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <div className="user-card">
          <div className={`avatar ${currentUser.avatarColor || ''}`}>{currentUser.avatar}</div>
          <div className="user-info">
            <div className="user-name">{currentUser.name.split(' ')[0]}</div>
            <div className="user-role">{currentUser.role}</div>
          </div>
        </div>
        <div className="nav-item" onClick={onLogout} style={{ color: 'var(--accent-red)' }}>
          <LogOut size={15} />
          <span>Sign Out</span>
        </div>
      </div>
    </aside>
  );
}
