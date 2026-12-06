import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function DashboardSidebar({ title, subtitle, items, activeTab, onSelectTab }) {
  return (
    <aside className="dashboard-sidebar" aria-label={`${title} navigation`}>
      <div className="dashboard-sidebar-head">
        <span className="eyebrow">Studio Console</span>
        <h2 className="dashboard-sidebar-title">{title}</h2>
        {subtitle && <p className="dashboard-sidebar-sub">{subtitle}</p>}
      </div>

      <nav className="dashboard-nav" aria-label="Dashboard sections">
        <ul>
          {items.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  className={`dashboard-nav-btn ${isActive ? 'is-active' : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => onSelectTab(item.id)}
                >
                  <Icon size={18} aria-hidden="true" />
                  <span>{item.label}</span>
                  {typeof item.badge === 'number' && item.badge > 0 && (
                    <span className="nav-pill-count">{item.badge}</span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="dashboard-sidebar-foot">
        <Link to="/" className="btn btn-outline-light btn-sm" style={{ width: '100%' }}>
          <ArrowLeft size={15} aria-hidden="true" />
          Back to Marketplace
        </Link>
      </div>
    </aside>
  );
}
