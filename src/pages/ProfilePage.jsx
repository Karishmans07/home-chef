import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  LogOut,
  MapPin,
  Package,
  Plus,
  Trash2,
  User,
  Heart,
  Check,
  ChefHat,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { formatDate, formatINR } from '../utils/formatters';
import { isValidPhone } from '../utils/validators';
import Modal from '../components/Modal';

export default function ProfilePage() {
  useDocumentTitle('Your Profile & Orders', 'Manage your HOME CHEF profile, saved addresses, and orders.');
  const {
    user,
    orders,
    wishlistIds,
    demoLogin,
    logout,
    updateProfile,
    addAddress,
    deleteAddress,
    setDefaultAddress,
  } = useApp();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('orders');
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [city, setCity] = useState(user?.city || 'Bengaluru');

  const [addrModalOpen, setAddrModalOpen] = useState(false);
  const [addrLabel, setAddrLabel] = useState('');
  const [addrLine, setAddrLine] = useState('');
  const [addrPhone, setAddrPhone] = useState(user?.phone || '');
  const [addrError, setAddrError] = useState('');

  if (!user) {
    return (
      <div className="surface-ivory section">
        <div className="container-narrow empty-state card">
          <User size={44} className="empty-state-icon" aria-hidden="true" />
          <h1>Sign In to View Your Profile</h1>
          <p>
            Access your saved addresses, order history, and live kitchen tracking. Use our instant
            demo sign-in or create a local demo profile.
          </p>
          <div className="empty-cart-actions">
            <button type="button" className="btn btn-primary btn-lg" onClick={() => demoLogin('customer')}>
              Quick Demo Customer Sign-In
            </button>
            <Link to="/login" className="btn btn-outline btn-lg">
              Go to Login Page
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const userOrders = orders.filter(
    (o) => o.customerId === user.id || o.customerEmail === user.email || orders.length > 0
  );

  const handleProfileSave = (e) => {
    e.preventDefault();
    if (!name.trim() || !isValidPhone(phone)) return;
    updateProfile({ name: name.trim(), phone: phone.trim(), city });
  };

  const handleAddAddress = (e) => {
    e.preventDefault();
    if (!addrLabel.trim() || addrLine.trim().length < 8) {
      setAddrError('Please enter a label (e.g. Home) and complete street address.');
      return;
    }
    setAddrError('');
    addAddress({
      label: addrLabel.trim(),
      recipient: user.name,
      phone: addrPhone.trim() || user.phone,
      line: addrLine.trim(),
      isDefault: true,
    });
    setAddrLabel('');
    setAddrLine('');
    setAddrModalOpen(false);
  };

  return (
    <div className="profile-page surface-ivory">
      <section className="page-banner surface-forest">
        <div className="container profile-banner-inner">
          <div>
            <span className="eyebrow">Demo Account • {user.role.toUpperCase()}</span>
            <h1 className="page-banner-title">Welcome, {user.name}</h1>
            <p className="page-banner-sub">
              {user.email} • {user.city}
            </p>
          </div>
          <div className="profile-banner-actions">
            {user.role === 'chef' && (
              <Link to="/chef-dashboard" className="btn btn-gold btn-sm">
                <ChefHat size={15} aria-hidden="true" /> Open Chef Dashboard
              </Link>
            )}
            {user.role === 'admin' && (
              <Link to="/admin" className="btn btn-gold btn-sm">
                <ShieldCheck size={15} aria-hidden="true" /> Open Admin Console
              </Link>
            )}
            <button
              type="button"
              className="btn btn-outline-light btn-sm"
              onClick={() => {
                logout();
                navigate('/');
              }}
            >
              <LogOut size={15} aria-hidden="true" />
              Sign Out
            </button>
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <div className="profile-tabs" role="tablist" aria-label="Profile sections">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'orders'}
              className={`cat-pill ${activeTab === 'orders' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('orders')}
            >
              <Package size={15} aria-hidden="true" /> Order History ({userOrders.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'addresses'}
              className={`cat-pill ${activeTab === 'addresses' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('addresses')}
            >
              <MapPin size={15} aria-hidden="true" /> Saved Addresses ({user.addresses?.length || 0})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'details'}
              className={`cat-pill ${activeTab === 'details' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('details')}
            >
              <User size={15} aria-hidden="true" /> Profile Details
            </button>
            <Link to="/wishlist" className="cat-pill">
              <Heart size={15} aria-hidden="true" /> Wishlist ({wishlistIds.length})
            </Link>
          </div>

          {activeTab === 'orders' && (
            <div className="orders-history-list">
              {userOrders.length === 0 ? (
                <div className="empty-state card">
                  <h2>No orders yet</h2>
                  <Link to="/explore" className="btn btn-primary">
                    Order Your First Meal
                  </Link>
                </div>
              ) : (
                userOrders.map((order) => (
                  <article key={order.id} className="card order-history-card">
                    <div className="order-history-head">
                      <div>
                        <span className="eyebrow">Order #{order.id}</span>
                        <h3>{formatDate(order.createdAt)}</h3>
                      </div>
                      <div className="order-history-badges">
                        <span className="badge badge-gold">{order.status}</span>
                        <strong className="order-history-total">{formatINR(order.total)}</strong>
                      </div>
                    </div>

                    <ul className="order-history-items">
                      {order.items.map((item, idx) => (
                        <li key={idx}>
                          {item.quantity} × {item.name} <span>({item.chefName})</span>
                        </li>
                      ))}
                    </ul>

                    <div className="order-history-foot">
                      <span className="order-history-meta">
                        {order.fulfillmentType} • {order.paymentMethod}
                      </span>
                      <Link to={`/orders/${order.id}`} className="btn btn-outline btn-sm">
                        View Details &amp; Track Live
                      </Link>
                    </div>
                  </article>
                ))
              )}
            </div>
          )}

          {activeTab === 'addresses' && (
            <div>
              <div className="section-header" style={{ marginBottom: '1.25rem' }}>
                <h2 className="section-title" style={{ fontSize: '1.85rem' }}>
                  Saved Delivery Addresses
                </h2>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => setAddrModalOpen(true)}
                >
                  <Plus size={15} aria-hidden="true" />
                  Add New Address
                </button>
              </div>

              <div className="grid-2">
                {(user.addresses || []).map((addr) => (
                  <article key={addr.id} className="card address-card">
                    <div className="address-card-head">
                      <strong>{addr.label}</strong>
                      {addr.isDefault && <span className="badge badge-veg">Default</span>}
                    </div>
                    <p>{addr.line}</p>
                    <span className="address-phone">{addr.phone}</span>
                    <div className="address-actions">
                      {!addr.isDefault && (
                        <button
                          type="button"
                          className="btn btn-outline btn-sm"
                          onClick={() => setDefaultAddress(addr.id)}
                        >
                          <Check size={14} aria-hidden="true" /> Set Default
                        </button>
                      )}
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm text-danger"
                        onClick={() => deleteAddress(addr.id)}
                      >
                        <Trash2 size={14} aria-hidden="true" /> Remove
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'details' && (
            <form className="card profile-edit-card" onSubmit={handleProfileSave}>
              <h2>Personal Information</h2>
              <p className="field-hint" style={{ marginBottom: '1.25rem' }}>
                Updates are stored locally in your browser.
              </p>

              <div className="field">
                <label htmlFor="prof-name">Full Name</label>
                <input
                  id="prof-name"
                  type="text"
                  className="input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="two-col-fields">
                <div className="field">
                  <label htmlFor="prof-phone">Phone Number</label>
                  <input
                    id="prof-phone"
                    type="tel"
                    className="input"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </div>

                <div className="field">
                  <label htmlFor="prof-city">City</label>
                  <select
                    id="prof-city"
                    className="select"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                  >
                    <option value="Bengaluru">Bengaluru</option>
                    <option value="Chennai">Chennai</option>
                    <option value="Mumbai">Mumbai</option>
                    <option value="Kolkata">Kolkata</option>
                    <option value="Pune">Pune</option>
                  </select>
                </div>
              </div>

              <button type="submit" className="btn btn-primary">
                Save Changes
              </button>
            </form>
          )}
        </div>
      </section>

      <Modal
        isOpen={addrModalOpen}
        onClose={() => setAddrModalOpen(false)}
        title="Add Delivery Address"
      >
        <form onSubmit={handleAddAddress} noValidate>
          <div className="field">
            <label htmlFor="addr-label">Address Label</label>
            <input
              id="addr-label"
              type="text"
              className="input"
              placeholder="e.g., Home, Studio, Parents House"
              value={addrLabel}
              onChange={(e) => setAddrLabel(e.target.value)}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="addr-phone">Contact Phone</label>
            <input
              id="addr-phone"
              type="tel"
              className="input"
              value={addrPhone}
              onChange={(e) => setAddrPhone(e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="addr-line">Full Street Address</label>
            <textarea
              id="addr-line"
              className="textarea"
              placeholder="Flat, Street, Neighbourhood, City, PIN"
              value={addrLine}
              onChange={(e) => setAddrLine(e.target.value)}
              required
            />
          </div>

          {addrError && <p className="field-error">{addrError}</p>}

          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '1rem' }}>
            <button type="button" className="btn btn-outline" onClick={() => setAddrModalOpen(false)}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Save Address
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
