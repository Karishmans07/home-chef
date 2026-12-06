import { useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, FastForward, MapPin, Search } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { ORDER_STAGES } from '../data/orders';
import { formatDateTime, formatINR } from '../utils/formatters';
import OrderProgress from '../components/OrderProgress';
import SmartImage from '../components/SmartImage';

export default function OrderTrackingPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { orders, updateOrderStatus } = useApp();
  const [lookupId, setLookupId] = useState(id || orders[0]?.id || '');

  const order = id ? orders.find((o) => o.id === id) : orders[0];
  useDocumentTitle(order ? `Track Order ${order.id}` : 'Track Order');

  const handleLookup = (e) => {
    e.preventDefault();
    const trimmed = lookupId.trim().toUpperCase();
    if (trimmed) {
      navigate(`/orders/${trimmed}`);
    }
  };

  const currentIdx = order ? ORDER_STAGES.indexOf(order.status) : -1;
  const nextStage =
    currentIdx >= 0 && currentIdx < ORDER_STAGES.length - 1
      ? ORDER_STAGES[currentIdx + 1]
      : null;

  return (
    <div className="tracking-page surface-ivory">
      <section className="page-banner surface-forest">
        <div className="container">
          <span className="eyebrow">Live Kitchen Progress (Demo)</span>
          <h1 className="page-banner-title">Order Tracking &amp; Details</h1>
          <p className="page-banner-sub">
            Follow your homemade meal from the chef’s hearth to your doorstep.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* Quick Lookup & Recent Switcher */}
          <div className="tracking-lookup-bar card">
            <form onSubmit={handleLookup} className="tracking-search-form">
              <label htmlFor="track-order-input" className="visually-hidden">
                Order number
              </label>
              <Search size={18} aria-hidden="true" />
              <input
                id="track-order-input"
                type="text"
                className="input"
                value={lookupId}
                onChange={(e) => setLookupId(e.target.value)}
                placeholder="Enter Order ID (e.g., HC-2026-4812)"
              />
              <button type="submit" className="btn btn-primary">
                Track Order
              </button>
            </form>

            <div className="recent-order-chips">
              <span className="spec-label">Recent Demo Orders:</span>
              <div className="pill-row">
                {orders.slice(0, 4).map((o) => (
                  <Link
                    key={o.id}
                    to={`/orders/${o.id}`}
                    className={`chip-btn ${order?.id === o.id ? 'is-active' : ''}`}
                  >
                    {o.id} ({o.status})
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {!order ? (
            <div className="empty-state card" style={{ marginTop: '1.5rem' }}>
              <h2>Order Not Found</h2>
              <p>Check the order number or choose one of your recent orders above.</p>
              <Link to="/explore" className="btn btn-primary">
                Explore Food
              </Link>
            </div>
          ) : (
            <div className="tracking-detail-stack">
              <div className="card tracking-progress-card">
                <div className="tracking-head">
                  <div>
                    <Link to="/profile" className="breadcrumb-back">
                      <ArrowLeft size={15} aria-hidden="true" /> Back to Order History
                    </Link>
                    <h2>Order #{order.id}</h2>
                    <p className="field-hint">
                      Placed on {formatDateTime(order.createdAt)} • {order.fulfillmentType}
                    </p>
                  </div>

                  <div className="tracking-head-actions">
                    <span className="badge badge-gold">{order.status}</span>
                    {nextStage && (
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => updateOrderStatus(order.id, nextStage)}
                      >
                        <FastForward size={15} aria-hidden="true" />
                        Simulate Next: {nextStage}
                      </button>
                    )}
                  </div>
                </div>

                <OrderProgress currentStatus={order.status} />
              </div>

              <div className="tracking-bottom-grid">
                {/* Timeline & Address */}
                <div className="card tracking-timeline-card">
                  <h3>Kitchen Timeline</h3>
                  <ol className="timeline-log">
                    {order.timeline.map((entry, idx) => (
                      <li key={idx} className="timeline-log-item">
                        <Clock size={15} aria-hidden="true" />
                        <div>
                          <strong>{entry.stage}</strong>
                          <span>{formatDateTime(entry.time)}</span>
                          <p>{entry.note}</p>
                        </div>
                      </li>
                    ))}
                  </ol>

                  <hr className="gold-divider" />

                  <h3>Delivery Details</h3>
                  <p className="tracking-address">
                    <MapPin size={16} aria-hidden="true" />
                    <span>
                      <strong>{order.customerName}</strong> ({order.customerPhone})
                      <br />
                      {order.address}
                    </span>
                  </p>
                </div>

                {/* Order Items Breakdown */}
                <div className="card tracking-items-card">
                  <h3>Dishes in This Order</h3>
                  <ul className="tracking-items-list">
                    {order.items.map((item, idx) => (
                      <li key={idx} className="tracking-item-row">
                        <SmartImage src={item.image} alt={item.name} className="tracking-item-img" />
                        <div className="tracking-item-copy">
                          <strong>{item.name}</strong>
                          <span>
                            {item.quantity} × {formatINR(item.price)} • {item.chefName}
                          </span>
                        </div>
                        <strong>{formatINR(item.price * item.quantity)}</strong>
                      </li>
                    ))}
                  </ul>

                  <dl className="summary-rows" style={{ marginTop: '1rem' }}>
                    <div>
                      <dt>Subtotal</dt>
                      <dd>{formatINR(order.subtotal)}</dd>
                    </div>
                    <div>
                      <dt>Delivery Fee</dt>
                      <dd>
                        {order.deliveryFee === 0 ? 'Complimentary' : formatINR(order.deliveryFee)}
                      </dd>
                    </div>
                    <div className="summary-total-row">
                      <dt>Total Paid ({order.paymentMethod})</dt>
                      <dd>{formatINR(order.total)}</dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
