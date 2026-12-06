import { useMemo, useState } from 'react';
import {
  LayoutDashboard,
  Users,
  ChefHat,
  UtensilsCrossed,
  ClipboardList,
  MessageSquare,
  Award,
  CheckCircle2,
  Trash2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { ORDER_STAGES } from '../data/orders';
import { formatDate, formatINR } from '../utils/formatters';
import DashboardLayout from '../layouts/DashboardLayout';
import Modal from '../components/Modal';
import Rating from '../components/Rating';
import SmartImage from '../components/SmartImage';

export default function AdminDashboardPage() {
  useDocumentTitle('Admin Curation Console', 'Manage customers, chefs, dishes, orders, and featured artisans.');
  const {
    customers,
    chefs,
    dishes,
    orders,
    toggleCustomerStatus,
    toggleChefVerification,
    toggleFeaturedChef,
    setChefOfTheWeek,
    toggleDishAvailability,
    deleteDish,
    updateOrderStatus,
    deleteDishReview,
  } = useApp();

  const [activeTab, setActiveTab] = useState('overview');
  const [deleteDishTarget, setDeleteDishTarget] = useState(null);

  const allReviews = useMemo(
    () =>
      dishes.flatMap((dish) =>
        dish.reviews.map((rev) => ({
          ...rev,
          dishId: dish.id,
          dishName: dish.name,
        }))
      ),
    [dishes]
  );

  const grossVolume = useMemo(
    () => orders.reduce((sum, o) => sum + o.total, 0) + 148900,
    [orders]
  );

  const sidebarItems = [
    { id: 'overview', label: 'Overview Statistics', icon: LayoutDashboard },
    { id: 'featured', label: 'Featured Chef Curation', icon: Award },
    { id: 'chefs', label: 'Chef Management', icon: ChefHat, badge: chefs.length },
    { id: 'customers', label: 'Customer Management', icon: Users, badge: customers.length },
    { id: 'dishes', label: 'Food Listings', icon: UtensilsCrossed, badge: dishes.length },
    { id: 'orders', label: 'Order Management', icon: ClipboardList, badge: orders.length },
    { id: 'reviews', label: 'Review Moderation', icon: MessageSquare, badge: allReviews.length },
  ];

  return (
    <DashboardLayout
      title="Admin Console"
      subtitle="Marketplace Curation (Demo)"
      sidebarItems={sidebarItems}
      activeTab={activeTab}
      onSelectTab={setActiveTab}
    >
      <div className="dashboard-header-bar">
        <div>
          <span className="eyebrow">Governance &amp; Curation</span>
          <h1>HOME CHEF Administration</h1>
        </div>
        <span className="badge badge-gold">Local Browser Demo State</span>
      </div>

      {activeTab === 'overview' && (
        <div className="dashboard-section-stack">
          <div className="stats-grid">
            <article className="card stat-card">
              <span>Gross Marketplace Volume</span>
              <strong>{formatINR(grossVolume)}</strong>
              <small>Mock platform cumulative</small>
            </article>
            <article className="card stat-card">
              <span>Registered Chefs</span>
              <strong>{chefs.length}</strong>
              <small>{chefs.filter((c) => c.verified).length} hygiene verified</small>
            </article>
            <article className="card stat-card">
              <span>Active Customers</span>
              <strong>{customers.length}</strong>
              <small>{customers.filter((c) => c.status === 'Active').length} active accounts</small>
            </article>
            <article className="card stat-card">
              <span>Published Dishes</span>
              <strong>{dishes.length}</strong>
              <small>{orders.length} live demo orders</small>
            </article>
          </div>

          <div className="card dashboard-panel">
            <div className="panel-head">
              <h2>Platform Curation Snapshot</h2>
            </div>
            <p className="field-hint">
              Use the sidebar to verify incoming home chefs, assign the homepage{' '}
              <strong>Chef of the Week</strong>, moderate customer reviews, or adjust order stages.
            </p>
          </div>
        </div>
      )}

      {activeTab === 'featured' && (
        <div className="card dashboard-panel">
          <div className="panel-head">
            <h2>Featured Chef &amp; Chef of the Week Management</h2>
          </div>
          <p className="field-hint" style={{ marginBottom: '1.25rem' }}>
            Changes here immediately update the Homepage spotlight and Featured Chefs section.
          </p>

          <div className="grid-2">
            {chefs.map((chef) => (
              <article key={chef.id} className="card featured-manage-card">
                <div className="featured-manage-top">
                  <SmartImage src={chef.avatar} alt={chef.name} className="table-thumb" />
                  <div>
                    <h3>{chef.name}</h3>
                    <span className="field-hint">
                      {chef.city} • {chef.rating}★
                    </span>
                  </div>
                  {chef.isChefOfTheWeek && <span className="badge badge-gold">Chef of the Week</span>}
                </div>

                <div className="featured-manage-actions">
                  <button
                    type="button"
                    className={`btn btn-sm ${chef.isChefOfTheWeek ? 'btn-gold' : 'btn-primary'}`}
                    onClick={() => setChefOfTheWeek(chef.id)}
                  >
                    <Award size={14} aria-hidden="true" />
                    {chef.isChefOfTheWeek ? 'Current Chef of the Week' : 'Set Chef of the Week'}
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => toggleFeaturedChef(chef.id)}
                  >
                    {chef.isFeatured ? 'Featured on Home ✓' : 'Mark as Featured'}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'chefs' && (
        <div className="card dashboard-panel">
          <div className="panel-head">
            <h2>Chef Management ({chefs.length})</h2>
          </div>
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th scope="col">Chef</th>
                  <th scope="col">City</th>
                  <th scope="col">Specialties</th>
                  <th scope="col">Verification</th>
                  <th scope="col">Rating</th>
                </tr>
              </thead>
              <tbody>
                {chefs.map((chef) => (
                  <tr key={chef.id}>
                    <td>
                      <div className="table-dish-cell">
                        <SmartImage src={chef.avatar} alt={chef.name} className="table-thumb" />
                        <div>
                          <strong>{chef.name}</strong>
                          <small>{chef.availability}</small>
                        </div>
                      </div>
                    </td>
                    <td>{chef.city}</td>
                    <td>{chef.cuisineSpecialty.join(', ')}</td>
                    <td>
                      <button
                        type="button"
                        className={`badge ${chef.verified ? 'badge-veg' : 'badge-warning'}`}
                        style={{ cursor: 'pointer', border: 0 }}
                        onClick={() => toggleChefVerification(chef.id)}
                      >
                        <CheckCircle2 size={12} aria-hidden="true" />
                        {chef.verified ? 'Verified' : 'Pending Review'}
                      </button>
                    </td>
                    <td>
                      <Rating value={chef.rating} count={chef.reviewCount} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'customers' && (
        <div className="card dashboard-panel">
          <div className="panel-head">
            <h2>Customer Management ({customers.length})</h2>
          </div>
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th scope="col">Customer</th>
                  <th scope="col">City</th>
                  <th scope="col">Orders</th>
                  <th scope="col">Total Spent</th>
                  <th scope="col">Status</th>
                </tr>
              </thead>
              <tbody>
                {customers.map((cust) => (
                  <tr key={cust.id}>
                    <td>
                      <strong>{cust.name}</strong>
                      <br />
                      <small>{cust.email}</small>
                    </td>
                    <td>{cust.city}</td>
                    <td>{cust.ordersCount}</td>
                    <td>{formatINR(cust.totalSpent)}</td>
                    <td>
                      <button
                        type="button"
                        className={`badge ${cust.status === 'Active' ? 'badge-veg' : 'badge-danger'}`}
                        style={{ cursor: 'pointer', border: 0 }}
                        onClick={() => toggleCustomerStatus(cust.id)}
                      >
                        {cust.status} (Toggle)
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'dishes' && (
        <div className="card dashboard-panel">
          <div className="panel-head">
            <h2>Food Listing Management ({dishes.length})</h2>
          </div>
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th scope="col">Dish</th>
                  <th scope="col">Chef</th>
                  <th scope="col">Price</th>
                  <th scope="col">Availability</th>
                  <th scope="col">Action</th>
                </tr>
              </thead>
              <tbody>
                {dishes.map((dish) => {
                  const chef = chefs.find((c) => c.id === dish.chefId);
                  return (
                    <tr key={dish.id}>
                      <td>
                        <strong>{dish.name}</strong>
                        <br />
                        <small>{dish.category}</small>
                      </td>
                      <td>{chef?.name || 'Home Chef'}</td>
                      <td>{formatINR(dish.price)}</td>
                      <td>
                        <button
                          type="button"
                          className={`badge ${
                            dish.availability === 'Available' ? 'badge-veg' : 'badge-danger'
                          }`}
                          style={{ cursor: 'pointer', border: 0 }}
                          onClick={() => toggleDishAvailability(dish.id)}
                        >
                          {dish.availability}
                        </button>
                      </td>
                      <td>
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm text-danger"
                          onClick={() => setDeleteDishTarget(dish)}
                        >
                          <Trash2 size={14} aria-hidden="true" /> Remove
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'orders' && (
        <div className="card dashboard-panel">
          <div className="panel-head">
            <h2>Order Management ({orders.length})</h2>
          </div>
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th scope="col">Order ID</th>
                  <th scope="col">Customer</th>
                  <th scope="col">Date</th>
                  <th scope="col">Total</th>
                  <th scope="col">Stage</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id}>
                    <td>
                      <strong>{order.id}</strong>
                    </td>
                    <td>{order.customerName}</td>
                    <td>{formatDate(order.createdAt)}</td>
                    <td>{formatINR(order.total)}</td>
                    <td>
                      <select
                        aria-label={`Order status for ${order.id}`}
                        className="select"
                        value={order.status}
                        onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                      >
                        {ORDER_STAGES.map((stage) => (
                          <option key={stage} value={stage}>
                            {stage}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'reviews' && (
        <div className="card dashboard-panel">
          <div className="panel-head">
            <h2>Review Moderation ({allReviews.length})</h2>
          </div>
          <div className="grid-2">
            {allReviews.map((rev) => (
              <article key={rev.id} className="card review-item">
                <div className="review-item-head">
                  <div>
                    <strong>{rev.author}</strong>
                    <span className="review-date">
                      {rev.dishName} • {formatDate(rev.date)}
                    </span>
                  </div>
                  <Rating value={rev.rating} showCount={false} />
                </div>
                <p>{rev.comment}</p>
                <div style={{ marginTop: '0.75rem', display: 'flex', justifyContent: 'flex-end' }}>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm text-danger"
                    onClick={() => deleteDishReview(rev.dishId, rev.id)}
                  >
                    <Trash2 size={14} aria-hidden="true" /> Remove Review
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      <Modal
        isOpen={Boolean(deleteDishTarget)}
        onClose={() => setDeleteDishTarget(null)}
        title="Remove Dish Listing"
      >
        <p style={{ marginBottom: '1.25rem' }}>
          Remove <strong>{deleteDishTarget?.name}</strong> from the marketplace catalog?
        </p>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
          <button
            type="button"
            className="btn btn-outline"
            autofocus
            onClick={() => setDeleteDishTarget(null)}
          >
            Cancel
          </button>
          <button
            type="button"
            className="btn btn-burgundy"
            onClick={() => {
              deleteDish(deleteDishTarget.id);
              setDeleteDishTarget(null);
            }}
          >
            Confirm Remove
          </button>
        </div>
      </Modal>
    </DashboardLayout>
  );
}
