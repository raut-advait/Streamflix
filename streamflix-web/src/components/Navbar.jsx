import { Link, useLocation } from 'react-router-dom';
import { House, Search, PartyPopper, UserRound } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();
  const { user } = useAuth();

  const getUserInitial = () => {
    const nameSource = String(user?.fullName || user?.email || 'User').trim();
    return nameSource.charAt(0).toUpperCase();
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <>
      <nav className="navbar">
        <div className="navbar-container">
          <Link to="/" className="navbar-logo">
            <span className="logo-s">S</span>TREAMFLIX
          </Link>

          <div className="navbar-links">
            <Link
              to="/"
              className={`nav-link ${isActive('/') ? 'nav-active' : ''}`}
            >
              Home
            </Link>
            <Link
              to="/browse"
              className={`nav-link ${isActive('/browse') ? 'nav-active' : ''}`}
            >
              Browse
            </Link>
            <Link
              to="/watch-parties"
              className={`nav-link nav-link-featured ${
                isActive('/watch-parties') || location.pathname.startsWith('/watch-parties/')
                  ? 'nav-active'
                  : ''
              }`}
            >
              Watch Parties
            </Link>
            <Link
              to="/subscriptions"
              className={`nav-link ${isActive('/subscriptions') ? 'nav-active' : ''}`}
            >
              Plans
            </Link>
          </div>

          <div className="navbar-right">
            <Link to="/profile" className="navbar-profile">
              <div className="profile-avatar">{getUserInitial()}</div>
            </Link>
          </div>
        </div>
      </nav>

      {/* Mobile Bottom Navigation */}
      <div className="mobile-bottom-nav">
        <Link
          to="/"
          className={isActive('/') ? 'active' : ''}
        >
          <House className="nav-icon" />
          <span>Home</span>
        </Link>
        <Link
          to="/browse"
          className={isActive('/browse') ? 'active' : ''}
        >
          <Search className="nav-icon" />
          <span>Browse</span>
        </Link>
        <Link
          to="/watch-parties"
          className={isActive('/watch-parties') || location.pathname.startsWith('/watch-parties/') ? 'active' : ''}
        >
          <PartyPopper className="nav-icon" />
          <span>Parties</span>
        </Link>
        <Link
          to="/profile"
          className={isActive('/profile') ? 'active' : ''}
        >
          <UserRound className="nav-icon" />
          <span>Profile</span>
        </Link>
      </div>
    </>
  );
};

export default Navbar;
