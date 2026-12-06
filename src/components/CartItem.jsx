import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { formatINR } from '../utils/formatters';
import SmartImage from './SmartImage';

export default function CartItem({ item, onUpdateQuantity, onRemove }) {
  const { dish, chef, quantity, lineTotal } = item;

  return (
    <article className="cart-item card">
      <Link to={`/food/${dish.id}`} className="cart-item-image-wrap">
        <SmartImage src={dish.images?.[0]} alt={dish.name} className="cart-item-image" />
      </Link>

      <div className="cart-item-info">
        <div className="cart-item-top">
          <div>
            <span
              className={`badge ${
                dish.dietary === 'Vegetarian' ? 'badge-veg' : 'badge-nonveg'
              }`}
            >
              {dish.dietary}
            </span>
            <h3 className="cart-item-title">
              <Link to={`/food/${dish.id}`}>{dish.name}</Link>
            </h3>
            {chef && (
              <p className="cart-item-chef">
                Prepared by <Link to={`/chefs/${chef.id}`}>{chef.name}</Link>
              </p>
            )}
          </div>
          <p className="cart-item-unit">{formatINR(dish.price)} each</p>
        </div>

        <div className="cart-item-controls">
          <div className="qty-stepper" aria-label={`Quantity for ${dish.name}`}>
            <button
              type="button"
              className="qty-btn"
              aria-label={`Decrease quantity of ${dish.name}`}
              onClick={() => onUpdateQuantity(dish.id, quantity - 1)}
            >
              <Minus size={15} aria-hidden="true" />
            </button>
            <span className="qty-value" aria-live="polite">
              {quantity}
            </span>
            <button
              type="button"
              className="qty-btn"
              aria-label={`Increase quantity of ${dish.name}`}
              onClick={() => onUpdateQuantity(dish.id, quantity + 1)}
            >
              <Plus size={15} aria-hidden="true" />
            </button>
          </div>

          <div className="cart-item-right">
            <strong className="cart-item-total">{formatINR(lineTotal)}</strong>
            <button
              type="button"
              className="btn btn-ghost btn-sm text-danger"
              aria-label={`Remove ${dish.name} from cart`}
              onClick={() => onRemove(dish.id)}
            >
              <Trash2 size={15} aria-hidden="true" />
              Remove
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
