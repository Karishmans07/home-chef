import { Link } from 'react-router-dom';
import { Clock, Heart, ShoppingBag, Eye } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatINR } from '../utils/formatters';
import Rating from './Rating';
import SmartImage from './SmartImage';

export default function FoodCard({ dish }) {
  const { chefs, isWishlisted, toggleWishlist, addToCart } = useApp();
  const chef = chefs.find((c) => c.id === dish.chefId);
  const wishlisted = isWishlisted(dish.id);
  const isSoldOut = dish.availability === 'Sold Out';

  return (
    <article className="card card-hover food-card">
      <div className="food-card-media">
        <Link to={`/food/${dish.id}`} className="food-card-image-link">
          <SmartImage
            src={dish.images?.[0]}
            alt={dish.name}
            className="food-card-image"
          />
        </Link>

        <div className="food-card-badges">
          <span
            className={`badge ${
              dish.dietary === 'Vegetarian' ? 'badge-veg' : 'badge-nonveg'
            }`}
          >
            {dish.dietary}
          </span>
          {dish.isNew && <span className="badge badge-gold">New</span>}
        </div>

        <button
          type="button"
          className={`wishlist-fab ${wishlisted ? 'is-active' : ''}`}
          aria-label={wishlisted ? `Remove ${dish.name} from wishlist` : `Save ${dish.name} to wishlist`}
          aria-pressed={wishlisted}
          onClick={() => toggleWishlist(dish.id)}
        >
          <Heart
            size={18}
            fill={wishlisted ? 'currentColor' : 'none'}
            aria-hidden="true"
          />
        </button>

        <span
          className={`availability-pill ${
            dish.availability === 'Available'
              ? 'is-available'
              : dish.availability === 'Pre-Order'
              ? 'is-preorder'
              : 'is-soldout'
          }`}
        >
          {dish.availability}
        </span>
      </div>

      <div className="food-card-body">
        <div className="food-card-meta">
          <span className="food-card-cuisine">{dish.cuisine}</span>
          <Rating value={dish.rating} count={dish.reviewCount} />
        </div>

        <h3 className="food-card-title">
          <Link to={`/food/${dish.id}`}>{dish.name}</Link>
        </h3>

        {chef && (
          <p className="food-card-chef">
            By <Link to={`/chefs/${chef.id}`}>{chef.name}</Link>
          </p>
        )}

        <div className="food-card-specs">
          <span className="food-card-time">
            <Clock size={14} aria-hidden="true" />
            {dish.prepTime}
          </span>
          <span className="food-card-price">{formatINR(dish.price)}</span>
        </div>

        <div className="food-card-actions">
          <button
            type="button"
            className="btn btn-primary btn-sm food-card-add"
            disabled={isSoldOut}
            onClick={() => addToCart(dish.id, 1)}
          >
            <ShoppingBag size={15} aria-hidden="true" />
            {isSoldOut ? 'Sold Out' : 'Add to Cart'}
          </button>
          <Link
            to={`/food/${dish.id}`}
            className="btn btn-outline btn-sm"
            aria-label={`View details for ${dish.name}`}
          >
            <Eye size={15} aria-hidden="true" />
            View
          </Link>
        </div>
      </div>
    </article>
  );
}
