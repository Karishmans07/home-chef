import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingBag, Sparkles, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { formatINR } from '../utils/formatters';
import CartItem from '../components/CartItem';

export default function CartPage() {
  useDocumentTitle('Shopping Cart', 'Review your homemade food basket before checkout.');
  const {
    cartItemsDetailed,
    cartCount,
    cartSubtotal,
    standardDeliveryFee,
    freeDeliveryThreshold,
    updateCartQuantity,
    removeFromCart,
    clearCart,
  } = useApp();

  const total = cartSubtotal + standardDeliveryFee;
  const remainingForFree = Math.max(0, freeDeliveryThreshold - cartSubtotal);

  return (
    <div className="cart-page surface-ivory">
      <section className="page-banner surface-forest">
        <div className="container">
          <span className="eyebrow">Your Basket</span>
          <h1 className="page-banner-title">Homemade Food Cart ({cartCount})</h1>
          <p className="page-banner-sub">
            Freshly prepared to order in small batches. Free doorstep delivery on orders above{' '}
            {formatINR(freeDeliveryThreshold)}.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {cartItemsDetailed.length === 0 ? (
            <div className="empty-cart-box card">
              <svg
                width="140"
                height="120"
                viewBox="0 0 140 120"
                fill="none"
                aria-hidden="true"
                className="empty-cart-svg"
              >
                <ellipse cx="70" cy="96" rx="48" ry="10" fill="#E9DFCF" />
                <path
                  d="M28 56C28 77.5 46.8 92 70 92C93.2 92 112 77.5 112 56H28Z"
                  fill="#26372B"
                  stroke="#C5A46D"
                  strokeWidth="2.5"
                />
                <path
                  d="M46 42C46 34 52 29 52 22M70 40C70 30 76 26 76 18M94 42C94 34 100 29 100 22"
                  stroke="#C5A46D"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
              <h2>Your Basket Awaits a Homemade Story</h2>
              <p>
                Explore heirloom biryanis, temple-style tiffins, healthy millet bowls, and pure A2
                ghee sweets crafted by our home chefs.
              </p>
              <div className="empty-cart-actions">
                <Link to="/explore" className="btn btn-primary btn-lg">
                  <ShoppingBag size={18} aria-hidden="true" />
                  Continue Shopping
                </Link>
                <Link to="/wishlist" className="btn btn-outline btn-lg">
                  View Saved Wishlist
                </Link>
              </div>
            </div>
          ) : (
            <div className="cart-layout">
              <div className="cart-items-col">
                <div className="cart-list-header">
                  <h2>Selected Dishes ({cartItemsDetailed.length})</h2>
                  <button type="button" className="btn btn-ghost btn-sm text-danger" onClick={clearCart}>
                    <Trash2 size={15} aria-hidden="true" />
                    Clear Cart
                  </button>
                </div>

                <div className="cart-items-stack">
                  {cartItemsDetailed.map((item) => (
                    <CartItem
                      key={item.dishId}
                      item={item}
                      onUpdateQuantity={updateCartQuantity}
                      onRemove={removeFromCart}
                    />
                  ))}
                </div>

                <div style={{ marginTop: '1.25rem' }}>
                  <Link to="/explore" className="btn btn-outline">
                    Continue Shopping
                  </Link>
                </div>
              </div>

              <aside className="cart-summary card" aria-label="Order summary">
                <h2>Order Summary</h2>

                {remainingForFree > 0 ? (
                  <div className="free-delivery-nudge">
                    <Sparkles size={16} aria-hidden="true" />
                    <span>
                      Add <strong>{formatINR(remainingForFree)}</strong> more for complimentary
                      delivery.
                    </span>
                  </div>
                ) : (
                  <div className="free-delivery-nudge is-unlocked">
                    <Sparkles size={16} aria-hidden="true" />
                    <span>Complimentary delivery unlocked!</span>
                  </div>
                )}

                <dl className="summary-rows">
                  <div>
                    <dt>Subtotal ({cartCount} items)</dt>
                    <dd>{formatINR(cartSubtotal)}</dd>
                  </div>
                  <div>
                    <dt>Estimated Delivery Fee</dt>
                    <dd>
                      {standardDeliveryFee === 0 ? 'Complimentary' : formatINR(standardDeliveryFee)}
                    </dd>
                  </div>
                  <div className="summary-total-row">
                    <dt>Total</dt>
                    <dd>{formatINR(total)}</dd>
                  </div>
                </dl>

                <Link to="/checkout" className="btn btn-gold btn-lg" style={{ width: '100%' }}>
                  Proceed to Checkout
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>

                <p className="summary-demo-note">
                  Self-pickup option (₹0 fee) is also available on the checkout screen.
                </p>
              </aside>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
