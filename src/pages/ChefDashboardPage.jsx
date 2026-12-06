import { useMemo, useState } from 'react';
import {
  LayoutDashboard,
  UtensilsCrossed,
  ClipboardList,
  MessageSquareHeart,
  Plus,
  Pencil,
  Trash2,
  Upload,
  TrendingUp,
  IndianRupee,
  Star,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { CATEGORIES, CUISINES } from '../data/categories';
import { ORDER_STAGES } from '../data/orders';
import { formatDate, formatINR } from '../utils/formatters';
import DashboardLayout from '../layouts/DashboardLayout';
import Modal from '../components/Modal';
import Rating from '../components/Rating';
import SmartImage from '../components/SmartImage';

const PRESET_IMAGES = [
  'https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1666190092159-3171cf0fbb12?auto=format&fit=crop&w=1000&q=80',
];

const EMPTY_FORM = {
  name: '',
  category: 'South Indian',
  cuisine: 'South Indian',
  dietary: 'Vegetarian',
  price: 320,
  prepTime: '30 mins',
  availability: 'Available',
  portions: 'Serves 1 (400g)',
  description: '',
  ingredientsText: 'Stone-ground spices, Organic grains, A2 cultured ghee',
  image: PRESET_IMAGES[0],
};

export default function ChefDashboardPage() {
  useDocumentTitle('Home Chef Studio', 'Manage your homemade menu, prices, orders, and reviews.');
  const {
    user,
    chefs,
    dishes,
    orders,
    addDish,
    updateDish,
    deleteDish,
    toggleDishAvailability,
    updateOrderStatus,
  } = useApp();

  const [selectedChefId, setSelectedChefId] = useState(
    user?.chefId || chefs[0]?.id || 'chef-meenakshi'
  );
  const activeChef = chefs.find((c) => c.id === selectedChefId) || chefs[0];

  const [activeTab, setActiveTab] = useState('overview');
  const [dishModalOpen, setDishModalOpen] = useState(false);
  const [editingDish, setEditingDish] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [formError, setFormError] = useState('');

  const chefDishes = useMemo(
    () => dishes.filter((d) => d.chefId === activeChef?.id),
    [activeChef?.id, dishes]
  );

  const chefOrders = useMemo(
    () =>
      orders.filter((order) =>
        order.items.some((item) => item.chefId === activeChef?.id)
      ),
    [activeChef?.id, orders]
  );

  const chefReviews = useMemo(
    () =>
      chefDishes.flatMap((dish) =>
        dish.reviews.map((rev) => ({ ...rev, dishName: dish.name }))
      ),
    [chefDishes]
  );

  const totalRevenue = useMemo(
    () =>
      chefOrders.reduce(
        (sum, order) =>
          sum +
          order.items
            .filter((i) => i.chefId === activeChef?.id)
            .reduce((s, i) => s + i.price * i.quantity, 0),
        0
      ) + 28450,
    [activeChef?.id, chefOrders]
  );

  const openCreateModal = () => {
    setEditingDish(null);
    setForm(EMPTY_FORM);
    setFormError('');
    setDishModalOpen(true);
  };

  const openEditModal = (dish) => {
    setEditingDish(dish);
    setForm({
      name: dish.name,
      category: dish.category,
      cuisine: dish.cuisine,
      dietary: dish.dietary,
      price: dish.price,
      prepTime: dish.prepTime,
      availability: dish.availability,
      portions: dish.portions || 'Serves 1',
      description: dish.description,
      ingredientsText: (dish.ingredients || []).join(', '),
      image: dish.images?.[0] || PRESET_IMAGES[0],
    });
    setFormError('');
    setDishModalOpen(true);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setForm((prev) => ({ ...prev, image: reader.result }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveDish = (e) => {
    e.preventDefault();
    if (form.name.trim().length < 3 || Number(form.price) <= 0 || form.description.trim().length < 10) {
      setFormError('Please provide a dish name, valid INR price, and description (min 10 chars).');
      return;
    }

    const payload = {
      name: form.name.trim(),
      chefId: activeChef.id,
      category: form.category,
      cuisine: form.cuisine,
      dietary: form.dietary,
      price: Number(form.price),
      prepTime: form.prepTime.trim() || '30 mins',
      availability: form.availability,
      portions: form.portions.trim() || 'Serves 1',
      calories: '460 kcal',
      spiceLevel: 'Balanced',
      description: form.description.trim(),
      ingredients: form.ingredientsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      images: [form.image || PRESET_IMAGES[0]],
    };

    if (editingDish) {
      updateDish(editingDish.id, payload);
    } else {
      addDish(payload);
    }
    setDishModalOpen(false);
  };

  const sidebarItems = [
    { id: 'overview', label: 'Overview & Revenue', icon: LayoutDashboard },
    { id: 'dishes', label: 'Food Listings', icon: UtensilsCrossed, badge: chefDishes.length },
    { id: 'orders', label: 'Incoming Orders', icon: ClipboardList, badge: chefOrders.length },
    { id: 'reviews', label: 'Customer Reviews', icon: MessageSquareHeart, badge: chefReviews.length },
  ];

  return (
    <DashboardLayout
      title="Home Chef Studio"
      subtitle={activeChef?.name}
      sidebarItems={sidebarItems}
      activeTab={activeTab}
      onSelectTab={setActiveTab}
    >
      <div className="dashboard-header-bar">
        <div>
          <span className="eyebrow">Frontend Kitchen Demo</span>
          <h1>{activeChef?.name}</h1>
        </div>

        <div className="dashboard-header-controls">
          <label htmlFor="chef-switcher" className="visually-hidden">
            Preview Chef Kitchen
          </label>
          <select
            id="chef-switcher"
            className="select"
            value={selectedChefId}
            onChange={(e) => setSelectedChefId(e.target.value)}
          >
            {chefs.map((c) => (
              <option key={c.id} value={c.id}>
                Kitchen: {c.name}
              </option>
            ))}
          </select>

          <button type="button" className="btn btn-gold" onClick={openCreateModal}>
            <Plus size={16} aria-hidden="true" />
            Add New Dish
          </button>
        </div>
      </div>

      {activeTab === 'overview' && (
        <div className="dashboard-section-stack">
          <div className="stats-grid">
            <article className="card stat-card">
              <div className="stat-icon">
                <IndianRupee size={20} aria-hidden="true" />
              </div>
              <span>Monthly Revenue (Mock)</span>
              <strong>{formatINR(totalRevenue)}</strong>
              <small>+18% vs last month</small>
            </article>
            <article className="card stat-card">
              <div className="stat-icon">
                <ClipboardList size={20} aria-hidden="true" />
              </div>
              <span>Total Orders</span>
              <strong>{chefOrders.length + 84}</strong>
              <small>{chefOrders.filter((o) => o.status !== 'Delivered').length} active now</small>
            </article>
            <article className="card stat-card">
              <div className="stat-icon">
                <UtensilsCrossed size={20} aria-hidden="true" />
              </div>
              <span>Active Dishes</span>
              <strong>{chefDishes.length}</strong>
              <small>
                {chefDishes.filter((d) => d.availability === 'Available').length} available today
              </small>
            </article>
            <article className="card stat-card">
              <div className="stat-icon">
                <Star size={20} aria-hidden="true" />
              </div>
              <span>Kitchen Rating</span>
              <strong>{activeChef?.rating} ★</strong>
              <small>{activeChef?.reviewCount} verified reviews</small>
            </article>
          </div>

          <div className="card dashboard-panel">
            <div className="panel-head">
              <h2>
                <TrendingUp size={18} aria-hidden="true" /> Recent Incoming Orders
              </h2>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => setActiveTab('orders')}>
                Manage All Orders
              </button>
            </div>

            {chefOrders.length === 0 ? (
              <p className="field-hint">No orders queued for this kitchen yet.</p>
            ) : (
              <div className="table-scroll">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th scope="col">Order ID</th>
                      <th scope="col">Customer</th>
                      <th scope="col">Items</th>
                      <th scope="col">Status</th>
                      <th scope="col">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {chefOrders.map((order) => (
                      <tr key={order.id}>
                        <td>
                          <strong>{order.id}</strong>
                        </td>
                        <td>{order.customerName}</td>
                        <td>{order.items.map((i) => `${i.quantity}× ${i.name}`).join(', ')}</td>
                        <td>
                          <span className="badge badge-gold">{order.status}</span>
                        </td>
                        <td>{formatINR(order.total)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'dishes' && (
        <div className="card dashboard-panel">
          <div className="panel-head">
            <h2>Manage Menu Listings ({chefDishes.length})</h2>
            <button type="button" className="btn btn-primary btn-sm" onClick={openCreateModal}>
              <Plus size={15} aria-hidden="true" /> Add Dish
            </button>
          </div>

          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th scope="col">Dish</th>
                  <th scope="col">Category</th>
                  <th scope="col">Price (INR)</th>
                  <th scope="col">Availability</th>
                  <th scope="col">Actions</th>
                </tr>
              </thead>
              <tbody>
                {chefDishes.map((dish) => (
                  <tr key={dish.id}>
                    <td>
                      <div className="table-dish-cell">
                        <SmartImage src={dish.images[0]} alt={dish.name} className="table-thumb" />
                        <div>
                          <strong>{dish.name}</strong>
                          <small>{dish.prepTime} • {dish.dietary}</small>
                        </div>
                      </div>
                    </td>
                    <td>{dish.category}</td>
                    <td>
                      <div className="inline-price-edit">
                        <strong>{formatINR(dish.price)}</strong>
                        <button
                          type="button"
                          className="chip-btn"
                          onClick={() => updateDish(dish.id, { price: dish.price + 20 })}
                          title="Increase price by ₹20"
                        >
                          +₹20
                        </button>
                      </div>
                    </td>
                    <td>
                      <button
                        type="button"
                        className={`badge ${
                          dish.availability === 'Available' ? 'badge-veg' : 'badge-danger'
                        }`}
                        style={{ cursor: 'pointer', border: 0 }}
                        onClick={() => toggleDishAvailability(dish.id)}
                      >
                        {dish.availability} (Toggle)
                      </button>
                    </td>
                    <td>
                      <div className="table-actions">
                        <button
                          type="button"
                          className="btn btn-outline btn-sm"
                          onClick={() => openEditModal(dish)}
                        >
                          <Pencil size={14} aria-hidden="true" /> Edit
                        </button>
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm text-danger"
                          onClick={() => setDeleteTarget(dish)}
                        >
                          <Trash2 size={14} aria-hidden="true" /> Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'orders' && (
        <div className="card dashboard-panel">
          <div className="panel-head">
            <h2>Incoming Orders ({chefOrders.length})</h2>
          </div>

          {chefOrders.length === 0 ? (
            <p className="field-hint">Place a demo order for this chef’s dishes to manage it here.</p>
          ) : (
            <div className="dashboard-orders-list">
              {chefOrders.map((order) => (
                <article key={order.id} className="card order-manage-card">
                  <div className="order-manage-top">
                    <div>
                      <strong>{order.id}</strong> • {order.customerName} ({order.fulfillmentType})
                      <p className="field-hint">{order.address}</p>
                    </div>
                    <strong className="order-manage-total">{formatINR(order.total)}</strong>
                  </div>

                  <ul className="order-history-items">
                    {order.items.map((item, idx) => (
                      <li key={idx}>
                        {item.quantity} × {item.name} — {formatINR(item.price * item.quantity)}
                      </li>
                    ))}
                  </ul>

                  <div className="order-status-updater">
                    <label htmlFor={`chef-status-${order.id}`}>Update Order Stage:</label>
                    <select
                      id={`chef-status-${order.id}`}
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
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'reviews' && (
        <div className="card dashboard-panel">
          <div className="panel-head">
            <h2>Customer Reviews ({chefReviews.length})</h2>
          </div>
          <div className="grid-2">
            {chefReviews.map((rev) => (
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
              </article>
            ))}
          </div>
        </div>
      )}

      {/* Add / Edit Dish Modal */}
      <Modal
        isOpen={dishModalOpen}
        onClose={() => setDishModalOpen(false)}
        title={editingDish ? 'Edit Homemade Dish' : 'Add New Homemade Dish'}
        size="lg"
      >
        <form onSubmit={handleSaveDish} noValidate>
          <div className="field">
            <label htmlFor="dish-name">Dish Name</label>
            <input
              id="dish-name"
              type="text"
              className="input"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g., Chettinad Pepper Kozhi Roast"
              required
            />
          </div>

          <div className="two-col-fields">
            <div className="field">
              <label htmlFor="dish-cat">Category</label>
              <select
                id="dish-cat"
                className="select"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              >
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="dish-cuisine">Cuisine</label>
              <select
                id="dish-cuisine"
                className="select"
                value={form.cuisine}
                onChange={(e) => setForm({ ...form, cuisine: e.target.value })}
              >
                {CUISINES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="three-col-fields">
            <div className="field">
              <label htmlFor="dish-diet">Dietary</label>
              <select
                id="dish-diet"
                className="select"
                value={form.dietary}
                onChange={(e) => setForm({ ...form, dietary: e.target.value })}
              >
                <option value="Vegetarian">Vegetarian</option>
                <option value="Non-Vegetarian">Non-Vegetarian</option>
              </select>
            </div>

            <div className="field">
              <label htmlFor="dish-price">Price (INR)</label>
              <input
                id="dish-price"
                type="number"
                min="50"
                className="input"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="dish-avail">Availability</label>
              <select
                id="dish-avail"
                className="select"
                value={form.availability}
                onChange={(e) => setForm({ ...form, availability: e.target.value })}
              >
                <option value="Available">Available</option>
                <option value="Pre-Order">Pre-Order</option>
                <option value="Sold Out">Sold Out</option>
              </select>
            </div>
          </div>

          <div className="two-col-fields">
            <div className="field">
              <label htmlFor="dish-prep">Prep Time</label>
              <input
                id="dish-prep"
                type="text"
                className="input"
                value={form.prepTime}
                onChange={(e) => setForm({ ...form, prepTime: e.target.value })}
              />
            </div>

            <div className="field">
              <label htmlFor="dish-portions">Portions</label>
              <input
                id="dish-portions"
                type="text"
                className="input"
                value={form.portions}
                onChange={(e) => setForm({ ...form, portions: e.target.value })}
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="dish-desc">Editorial Description</label>
            <textarea
              id="dish-desc"
              className="textarea"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Describe the flavours, cooking vessel, and family heritage..."
              required
            />
          </div>

          <div className="field">
            <label htmlFor="dish-ing">Ingredients (comma-separated)</label>
            <input
              id="dish-ing"
              type="text"
              className="input"
              value={form.ingredientsText}
              onChange={(e) => setForm({ ...form, ingredientsText: e.target.value })}
            />
          </div>

          {/* Image Upload Preview */}
          <div className="field">
            <label htmlFor="dish-img-upload">Dish Photograph &amp; Upload Preview</label>
            <div className="image-upload-row">
              <SmartImage src={form.image} alt="Dish preview" className="upload-preview-thumb" />
              <div className="upload-controls">
                <label htmlFor="dish-img-upload" className="btn btn-outline btn-sm">
                  <Upload size={15} aria-hidden="true" />
                  Upload Image File
                </label>
                <input
                  id="dish-img-upload"
                  type="file"
                  accept="image/*"
                  className="visually-hidden"
                  onChange={handleImageUpload}
                />
                <div className="preset-thumbs">
                  {PRESET_IMAGES.map((img, i) => (
                    <button
                      key={img}
                      type="button"
                      className={`preset-thumb-btn ${form.image === img ? 'is-selected' : ''}`}
                      onClick={() => setForm({ ...form, image: img })}
                      aria-label={`Select sample dish photo ${i + 1}`}
                    >
                      <SmartImage src={img} alt={`Sample ${i + 1}`} />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {formError && <p className="field-error">{formError}</p>}

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1rem' }}>
            <button type="button" className="btn btn-outline" onClick={() => setDishModalOpen(false)}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {editingDish ? 'Save Dish Changes' : 'Publish Dish'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        title="Confirm Dish Removal"
      >
        <p style={{ marginBottom: '1.25rem' }}>
          Are you sure you want to remove <strong>{deleteTarget?.name}</strong> from your home
          kitchen menu?
        </p>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
          <button
            type="button"
            className="btn btn-outline"
            autofocus
            onClick={() => setDeleteTarget(null)}
          >
            Keep Dish
          </button>
          <button
            type="button"
            className="btn btn-burgundy"
            onClick={() => {
              deleteDish(deleteTarget.id);
              setDeleteTarget(null);
            }}
          >
            Delete Dish
          </button>
        </div>
      </Modal>
    </DashboardLayout>
  );
}
