import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import {
  Search,
  Heart,
  ShoppingBag,
  User,
  ChefHat,
  Menu,
  X,
  ShieldCheck,
  LayoutDashboard,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Navbar() {
  const { user, wishlistIds, cartCount } = useApp();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    navigate(trimmed ? `/explore?q=${encodeURIComponent(trimmed)}` : '/explore');
    setSearchOpen(false);
  };

  const navLinkClass = ({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`;

  return (
    <header className="site-header">
      <div className="top-announcement">
        <div className="container top-announcement-inner">
          <span>Not Just Food. A Story Made at Home.</span>
          <span className="top-announcement-right">
            <Link to="/chef-dashboard">
              <LayoutDashboard size={13} aria-hidden="true" />
              Chef Studio
            </Link>
            <span aria-hidden="true">•</span>
            <Link to="/admin">
              <ShieldCheck size={13} aria-hidden="true" />
              Admin Console
            </Link>
          </span>
        </div>
      </div>

      <div className="container header-inner">
        <Link to="/" className="brand-logo" aria-label="HOME CHEF Home">
          <span className="brand-crest" aria-hidden="true">
            <ChefHat size={20} />
          </span>
          <span className="brand-text">
            <strong>HOME CHEF</strong>
            <small>Atelier Kitchens</small>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Primary">
          <ul className="nav-list">
            <li>
              <NavLink to="/" end className={navLinkClass}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/explore" className={navLinkClass}>
                Explore Food
              </NavLink>
            </li>
            <li>
              <NavLink to="/chefs" className={navLinkClass}>
                Our Chefs
              </NavLink>
            </li>
            <li>
              <NavLink to="/categories" className={navLinkClass}>
                Categories
              </NavLink>
            </li>
            <li>
              <NavLink to="/story" className={navLinkClass}>
                Our Story
              </NavLink>
            </li>
          </ul>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="btn-icon action-icon-btn"
            aria-label={searchOpen ? 'Close search bar' : 'Open search bar'}
            aria-expanded={searchOpen}
            aria-controls="header-search-drawer"
            onClick={() => setSearchOpen((prev) => !prev)}
          >
            <Search size={19} aria-hidden="true" />
          </button>

          <Link
            to="/wishlist"
            className="btn-icon action-icon-btn badge-anchor"
            aria-label={`Wishlist (${wishlistIds.length} saved)`}
          >
            <Heart size={19} aria-hidden="true" />
            {wishlistIds.length > 0 && (
              <span className="icon-badge">{wishlistIds.length}</span>
            )}
          </Link>

          <Link
            to="/cart"
            className="btn-icon action-icon-btn badge-anchor"
            aria-label={`Shopping cart (${cartCount} items)`}
          >
            <ShoppingBag size={19} aria-hidden="true" />
            {cartCount > 0 && <span className="icon-badge">{cartCount}</span>}
          </Link>

          {user ? (
            <Link to="/profile" className="btn btn-outline btn-sm header-profile-btn">
              <User size={15} aria-hidden="true" />
              <span>{user.name.split(' ')[0]}</span>
            </Link>
          ) : (
            <Link to="/login" className="btn btn-outline btn-sm header-profile-btn">
              <User size={15} aria-hidden="true" />
              <span>Login</span>
            </Link>
          )}

          <Link to="/become-a-chef" className="btn btn-gold btn-sm header-chef-cta">
            Become a Chef
          </Link>

          <button
            type="button"
            className="btn-icon mobile-menu-toggle"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {searchOpen && (
        <div id="header-search-drawer" className="header-search-drawer">
          <div className="container">
            <search>
              <form className="header-search-form" onSubmit={handleSearchSubmit}>
                <label htmlFor="header-search-input" className="visually-hidden">
                  Search dishes or chefs
                </label>
                <Search size={18} aria-hidden="true" className="search-icon" />
                <input
                  id="header-search-input"
                  type="search"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search saffron biryani, Mysore pak, Chef Meenakshi..."
                  className="search-input"
                />
                <button type="submit" className="btn btn-primary btn-sm">
                  Find Food
                </button>
              </form>
            </search>
          </div>
        </div>
      )}

      {mobileOpen && (
        <div id="mobile-nav-drawer" className="mobile-drawer">
          <nav aria-label="Mobile primary">
            <ul className="mobile-nav-list">
              <li>
                <NavLink to="/" end className={navLinkClass}>
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/explore" className={navLinkClass}>
                  Explore Food
                </NavLink>
              </li>
              <li>
                <NavLink to="/chefs" className={navLinkClass}>
                  Our Chefs
                </NavLink>
              </li>
              <li>
                <NavLink to="/categories" className={navLinkClass}>
                  Categories
                </NavLink>
              </li>
              <li>
                <NavLink to="/story" className={navLinkClass}>
                  Our Story
                </NavLink>
              </li>
              <li>
                <NavLink to="/track-order" className={navLinkClass}>
                  Track Order
                </NavLink>
              </li>
              <li>
                <NavLink to="/contact" className={navLinkClass}>
                  Contact Us
                </NavLink>
              </li>
              <li>
                <NavLink to="/faq" className={navLinkClass}>
                  FAQ
                </NavLink>
              </li>
            </ul>
          </nav>

          <div className="mobile-drawer-actions">
            <Link to={user ? '/profile' : '/login'} className="btn btn-outline">
              <User size={16} aria-hidden="true" />
              {user ? `${user.name} (Profile)` : 'Login / Sign Up'}
            </Link>
            <Link to="/become-a-chef" className="btn btn-gold">
              Become a Home Chef
            </Link>
            <div className="mobile-studio-links">
              <Link to="/chef-dashboard" className="btn btn-ghost btn-sm">
                Home Chef Dashboard
              </Link>
              <Link to="/admin" className="btn btn-ghost btn-sm">
                Admin Dashboard
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
