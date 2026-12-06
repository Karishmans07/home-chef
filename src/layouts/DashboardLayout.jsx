import Navbar from '../components/Navbar';
import Toast from '../components/Toast';
import DashboardSidebar from '../components/DashboardSidebar';

export default function DashboardLayout({
  title,
  subtitle,
  sidebarItems,
  activeTab,
  onSelectTab,
  children,
}) {
  return (
    <div className="app-shell">
      <a href="#dashboard-main" className="skip-link">
        Skip to dashboard content
      </a>
      <Navbar />
      <div className="dashboard-shell">
        <DashboardSidebar
          title={title}
          subtitle={subtitle}
          items={sidebarItems}
          activeTab={activeTab}
          onSelectTab={onSelectTab}
        />
        <main id="dashboard-main" tabIndex={-1} className="dashboard-main">
          {children}
        </main>
      </div>
      <Toast />
    </div>
  );
}
