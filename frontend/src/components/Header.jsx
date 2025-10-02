import { useAuth } from '../contexts/AuthContext';

function Header() {
  const { user, logout } = useAuth();

  return (
    <header className="app-header">
      <div className="header-content">
        <div className="header-search">
          <input type="search" placeholder="Search..." />
        </div>
        <div className="header-right">
          <div className="user-profile">
            <span>{user?.email}</span>
            <button onClick={logout} className="logout-button">
              Logout
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;