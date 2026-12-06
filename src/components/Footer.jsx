import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChefHat, Mail, MapPin, Phone, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { isValidEmail } from '../utils/validators';

export default function Footer() {
  const { subscribeNewsletter } = useApp();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    subscribeNewsletter(email);
    setEmail('');
  };

  return (
    <footer className="site-footer surface-forest">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/" className="brand-logo brand-logo-light">
            <span className="brand-crest" aria-hidden="true">
              <ChefHat size={20} />
            </span>
            <span className="brand-text">
              <strong>HOME CHEF</strong>
              <small>Atelier Kitchens</small>
            </span>
          </Link>
          <p className="footer-tagline">
            “Not Just Food. A Story Made at Home.” Connecting discerning tables with verified
            independent home cooks across India.
          </p>
          <div className="footer-contact-meta">
            <span>
              <MapPin size={15} aria-hidden="true" />
              Bengaluru • Chennai • Mumbai • Kolkata • Pune
            </span>
            <span>
              <Phone size={15} aria-hidden="true" />
              +91 80 4123 9800 (Concierge Demo)
            </span>
            <span>
              <Mail size={15} aria-hidden="true" />
              concierge@homechef.demo
            </span>
          </div>
        </div>

        <div className="footer-links-group">
          <h3>Marketplace</h3>
          <ul>
            <li>
              <Link to="/explore">Explore Homemade Food</Link>
            </li>
            <li>
              <Link to="/chefs">Our Home Chefs</Link>
            </li>
            <li>
              <Link to="/categories">Browse Categories</Link>
            </li>
            <li>
              <Link to="/wishlist">Saved Wishlist</Link>
            </li>
            <li>
              <Link to="/track-order">Order Tracking</Link>
            </li>
          </ul>
        </div>

        <div className="footer-links-group">
          <h3>Atelier &amp; Portals</h3>
          <ul>
            <li>
              <Link to="/story">Our Story</Link>
            </li>
            <li>
              <Link to="/become-a-chef">Become a Home Chef</Link>
            </li>
            <li>
              <Link to="/chef-dashboard">Home Chef Dashboard</Link>
            </li>
            <li>
              <Link to="/admin">Admin Curation Console</Link>
            </li>
            <li>
              <Link to="/faq">Frequently Asked Questions</Link>
            </li>
            <li>
              <Link to="/contact">Contact Concierge</Link>
            </li>
          </ul>
        </div>

        <div className="footer-newsletter">
          <h3>The Sunday Table</h3>
          <p>
            Receive weekly menu dispatches, seasonal heirloom releases, and stories from our home
            kitchens.
          </p>
          <form onSubmit={handleSubmit} className="footer-newsletter-form" noValidate>
            <label htmlFor="footer-newsletter-email" className="visually-hidden">
              Email address
            </label>
            <div className="footer-input-row">
              <input
                id="footer-newsletter-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError('');
                }}
                placeholder="you@domain.com"
                autoComplete="email"
                aria-invalid={Boolean(error)}
                aria-describedby={error ? 'footer-newsletter-err' : undefined}
              />
              <button type="submit" className="btn btn-gold btn-sm" aria-label="Subscribe">
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
            {error && (
              <p id="footer-newsletter-err" className="footer-error" role="alert">
                {error}
              </p>
            )}
          </form>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© 2026 HOME CHEF. Crafted for authentic homemade dining.</p>
        <p className="footer-demo-note">
          Frontend Marketplace Demonstration — simulated auth, localStorage persistence &amp; demo
          checkout only.
        </p>
      </div>
    </footer>
  );
}
