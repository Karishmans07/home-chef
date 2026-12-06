import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Info, MapPin, ShieldCheck, Truck, Store } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { formatINR } from '../utils/formatters';
import { isValidEmail, isValidPhone } from '../utils/validators';

export default function CheckoutPage() {
  useDocumentTitle('Demo Checkout', 'Simulated checkout for HOME CHEF.');
  const {
    user,
    cartItemsDetailed,
    cartSubtotal,
    freeDeliveryThreshold,
    placeOrder,
  } = useApp();

  const defaultAddr = user?.addresses?.find((a) => a.isDefault) || user?.addresses?.[0];

  const [customerName, setCustomerName] = useState(user?.name || '');
  const [customerPhone, setCustomerPhone] = useState(user?.phone || '');
  const [customerEmail, setCustomerEmail] = useState(user?.email || '');
  const [address, setAddress] = useState(defaultAddr?.line || '');
  const [fulfillmentType, setFulfillmentType] = useState('Delivery');
  const [paymentMethod, setPaymentMethod] = useState('UPI (Demo)');
  const [errors, setErrors] = useState({});
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  const deliveryFee =
    fulfillmentType === 'Self-Pickup'
      ? 0
      : cartSubtotal >= freeDeliveryThreshold
      ? 0
      : 45;

  const total = cartSubtotal + deliveryFee;

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (customerName.trim().length < 2) nextErrors.customerName = 'Full name is required.';
    if (!isValidPhone(customerPhone)) nextErrors.customerPhone = 'Valid phone number is required.';
    if (!isValidEmail(customerEmail)) nextErrors.customerEmail = 'Valid email is required.';
    if (fulfillmentType === 'Delivery' && address.trim().length < 8) {
      nextErrors.address = 'Please enter your complete delivery address.';
    }

    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const order = placeOrder({
      customerName,
      customerPhone,
      customerEmail,
      address,
      fulfillmentType,
      paymentMethod,
    });
    setConfirmedOrder(order);
  };

  if (confirmedOrder) {
    return (
      <div className="checkout-page surface-ivory section">
        <div className="container-narrow">
          <div className="confirmation-card card">
            <div className="confirmation-icon">
              <CheckCircle2 size={44} aria-hidden="true" />
            </div>
            <span className="eyebrow">Demo Order Confirmed</span>
            <h1>Thank You, {confirmedOrder.customerName}</h1>
            <p className="confirmation-sub">
              Your homemade order has been queued with our artisan kitchens. Remember, this is a
              frontend demonstration — <strong>no real money has been charged</strong>.
            </p>

            <div className="order-number-box">
              <span>Mock Order Number</span>
              <strong>{confirmedOrder.id}</strong>
            </div>

            <dl className="confirmation-meta">
              <div>
                <dt>Fulfillment</dt>
                <dd>{confirmedOrder.fulfillmentType}</dd>
              </div>
              <div>
                <dt>Simulated Payment</dt>
                <dd>{confirmedOrder.paymentMethod}</dd>
              </div>
              <div>
                <dt>Total (Demo)</dt>
                <dd>{formatINR(confirmedOrder.total)}</dd>
              </div>
            </dl>

            <div className="confirmation-actions">
              <Link to={`/orders/${confirmedOrder.id}`} className="btn btn-primary btn-lg">
                Track Your Order Live
              </Link>
              <Link to="/explore" className="btn btn-outline btn-lg">
                Continue Exploring
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (cartItemsDetailed.length === 0) {
    return (
      <div className="checkout-page surface-ivory section">
        <div className="container empty-state card">
          <h1>Your Cart Is Empty</h1>
          <p>Add homemade dishes to your cart before proceeding to checkout.</p>
          <Link to="/explore" className="btn btn-primary">
            Explore Homemade Food
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page surface-ivory">
      <section className="page-banner surface-forest">
        <div className="container">
          <span className="eyebrow">Frontend Simulation</span>
          <h1 className="page-banner-title">Complete Your Order</h1>
          <p className="page-banner-sub">
            Review your delivery preferences and confirm your simulated order.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container checkout-layout">
          <form className="checkout-form card" onSubmit={handlePlaceOrder} noValidate>
            <div className="demo-warning-banner" role="note">
              <Info size={18} aria-hidden="true" />
              <span>
                <strong>Simulated Checkout Only:</strong> No real payment gateway is connected and
                no real money will be charged.
              </span>
            </div>

            <h2>1. Contact Information</h2>
            <div className="two-col-fields">
              <div className="field">
                <label htmlFor="chk-name">Recipient Full Name</label>
                <input
                  id="chk-name"
                  type="text"
                  className="input"
                  autoComplete="name"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  aria-invalid={Boolean(errors.customerName)}
                  required
                />
                {errors.customerName && <span className="field-error">{errors.customerName}</span>}
              </div>

              <div className="field">
                <label htmlFor="chk-phone">Phone Number</label>
                <input
                  id="chk-phone"
                  type="tel"
                  className="input"
                  autoComplete="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  aria-invalid={Boolean(errors.customerPhone)}
                  required
                />
                {errors.customerPhone && (
                  <span className="field-error">{errors.customerPhone}</span>
                )}
              </div>
            </div>

            <div className="field">
              <label htmlFor="chk-email">Email for Order Updates</label>
              <input
                id="chk-email"
                type="email"
                className="input"
                autoComplete="email"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                aria-invalid={Boolean(errors.customerEmail)}
                required
              />
              {errors.customerEmail && <span className="field-error">{errors.customerEmail}</span>}
            </div>

            <hr className="gold-divider" />

            <h2>2. Delivery or Self-Pickup</h2>
            <div className="fulfillment-grid" role="radiogroup" aria-label="Fulfillment method">
              <label
                className={`choice-card ${fulfillmentType === 'Delivery' ? 'is-selected' : ''}`}
              >
                <input
                  type="radio"
                  name="fulfillment"
                  value="Delivery"
                  checked={fulfillmentType === 'Delivery'}
                  onChange={(e) => setFulfillmentType(e.target.value)}
                />
                <Truck size={20} aria-hidden="true" />
                <div>
                  <strong>Doorstep Delivery</strong>
                  <span>
                    {cartSubtotal >= freeDeliveryThreshold
                      ? 'Complimentary above ₹999'
                      : '₹45 flat delivery fee'}
                  </span>
                </div>
              </label>

              <label
                className={`choice-card ${fulfillmentType === 'Self-Pickup' ? 'is-selected' : ''}`}
              >
                <input
                  type="radio"
                  name="fulfillment"
                  value="Self-Pickup"
                  checked={fulfillmentType === 'Self-Pickup'}
                  onChange={(e) => setFulfillmentType(e.target.value)}
                />
                <Store size={20} aria-hidden="true" />
                <div>
                  <strong>Kitchen Self-Pickup</strong>
                  <span>Complimentary • Collect from neighbourhood</span>
                </div>
              </label>
            </div>

            {fulfillmentType === 'Delivery' && (
              <div className="field" style={{ marginTop: '1rem' }}>
                {user?.addresses?.length > 0 && (
                  <div className="saved-address-pills">
                    <span className="spec-label">Use Saved Address:</span>
                    <div className="pill-row">
                      {user.addresses.map((addr) => (
                        <button
                          key={addr.id}
                          type="button"
                          className={`chip-btn ${address === addr.line ? 'is-active' : ''}`}
                          onClick={() => setAddress(addr.line)}
                        >
                          <MapPin size={12} aria-hidden="true" /> {addr.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <label htmlFor="chk-address">Delivery Address</label>
                <textarea
                  id="chk-address"
                  className="textarea"
                  autoComplete="street-address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House/Flat No., Street, Neighbourhood, City, PIN"
                  aria-invalid={Boolean(errors.address)}
                  required
                />
                {errors.address && <span className="field-error">{errors.address}</span>}
              </div>
            )}

            <hr className="gold-divider" />

            <h2>3. Simulated Payment Method</h2>
            <div className="payment-methods-list">
              {['UPI (Demo)', 'Credit / Debit Card (Demo)', 'Cash on Delivery (Demo)'].map(
                (method) => (
                  <label
                    key={method}
                    className={`choice-card ${paymentMethod === method ? 'is-selected' : ''}`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={method}
                      checked={paymentMethod === method}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <ShieldCheck size={18} aria-hidden="true" />
                    <div>
                      <strong>{method}</strong>
                      <span>Simulated frontend confirmation — no real charge</span>
                    </div>
                  </label>
                )
              )}
            </div>

            <button
              type="submit"
              className="btn btn-gold btn-lg"
              style={{ width: '100%', marginTop: '1.5rem' }}
            >
              Place Demo Order • {formatINR(total)}
            </button>
          </form>

          <aside className="checkout-summary card" aria-label="Checkout order summary">
            <h2>Order Summary</h2>
            <ul className="checkout-items-list">
              {cartItemsDetailed.map((entry) => (
                <li key={entry.dishId} className="checkout-item-row">
                  <div>
                    <strong>
                      {entry.quantity} × {entry.dish.name}
                    </strong>
                    <span>{entry.chef?.name}</span>
                  </div>
                  <span>{formatINR(entry.lineTotal)}</span>
                </li>
              ))}
            </ul>

            <dl className="summary-rows">
              <div>
                <dt>Subtotal</dt>
                <dd>{formatINR(cartSubtotal)}</dd>
              </div>
              <div>
                <dt>Delivery ({fulfillmentType})</dt>
                <dd>{deliveryFee === 0 ? 'Complimentary' : formatINR(deliveryFee)}</dd>
              </div>
              <div className="summary-total-row">
                <dt>Total Payable (Demo)</dt>
                <dd>{formatINR(total)}</dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>
    </div>
  );
}
