import { Link, useLocation } from 'react-router-dom';

function Sidebar() {
  const location = useLocation();

  const menuItems = [
    {
      path: '/dashboard',
      icon: '📊',
      label: 'Dashboard'
    },
    {
      path: '/simulator',
      icon: '🔄',
      label: 'Carbon Simulator'
    },
    {
      path: '/reports',
      icon: '📈',
      label: 'Reports'
    },
    {
      path: '/goals',
      icon: '🎯',
      label: 'Goals'
    }
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h1 className="logo">CarbonPlay</h1>
      </div>
      
      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </Link>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="carbon-status">
          <h3>Carbon Status</h3>
          <p>🌱 -15% this month</p>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;