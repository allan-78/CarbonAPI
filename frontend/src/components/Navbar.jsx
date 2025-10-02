import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-brand">
        <Link to="/">
          <img src="/logo.svg" alt="CarbonPlay" className="logo-img" />
          CarbonPlay
        </Link>
      </div>
      <ul className="nav-links">
        <li><Link to="/features">Features</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/docs">Docs</Link></li>
        <li><Link to="/login" className="btn-login">Sign In</Link></li>
        <li><Link to="/register" className="btn-primary">Get Started</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;