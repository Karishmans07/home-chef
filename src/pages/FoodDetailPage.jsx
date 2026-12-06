import { useState, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  Clock,
  Flame,
  Heart,
  MapPin,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { formatDate, formatINR } from '../utils/formatters';
import Rating from '../components/Rating';
import FoodCard from '../components/FoodCard';
import SmartImage from '../components/SmartImage';

export default function FoodDetailPage() {
  const { id } = useParams();
  const { dishes, chefs, addToCart, isWishlisted, toggleWishlist, addDishReview, user } = useApp();

  const dish = dishes.find((d) => d.id === id);
  const chef = chefs.find((c) => c.id === dish?.chefId);

  useDocumentTitle(dish ? dish.name : 'Dish Not Found', dish?.description);

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const [reviewAuthor, setReviewAuthor] = useState(user?.name || '');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewError, setReviewError] = useState('');

  const similarDishes = useMemo(() => {
    if (!dish) return [];
    return dishes
      .filter((d) => d.id !== dish.id && (d.category === dish.category || d.cuisine === dish.cuisine))
      .slice(0, 3);
  }, [dish, dishes]);

  if (!dish) {
    return (
      <div className="section surface-ivory">
        <div className="container empty-state card">
          <h1>Dish Not Found</h1>
          <p>This seasonal dish may have been rotated out of the active pantry.</p>
          <Link to="/explore" className="btn btn-primary">
            Explore Available Food
          </Link>
        </div>
      </div>
    );
  }

  const wishlisted = isWishlisted(dish.id);
  const images = dish.images?.length ? dish.images : [''];
  const isSoldOut = dish.availability === 'Sold Out';

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!reviewAuthor.trim() || reviewComment.trim().length < 8) {
      setReviewError('Please enter your name and a tasting note of at least 8 characters.');
      return;
    }
    setReviewError('');
    addDishReview(dish.id, {
      author: reviewAuthor,
      rating: reviewRating,
      comment: reviewComment,
    });
    setReviewComment('');
  };

  return (
    <div className="food-detail-page surface-ivory">
      <div className="container section-tight">
        <nav aria-label="Breadcrumb" className="breadcrumb-nav">
          <Link to="/explore" className="breadcrumb-back">
            <ArrowLeft size={16} aria-hidden="true" />
            Back to Explore Food
          </Link>
          <span aria-hidden="true">/</span>
          <span>{dish.category}</span>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{dish.name}</span>
        </nav>

        <div className="detail-grid">
          {/* Gallery */}
          <div className="detail-gallery">
            <div className="detail-main-frame card">
              <SmartImage
                src={images[selectedImage] || images[0]}
                alt={dish.name}
                className="detail-main-img"
                loading="eager"
              />
            </div>

            {images.length > 1 && (
              <div className="detail-thumbs" role="group" aria-label="Dish images">
                {images.map((img, idx) => (
                  <button
                    key={img + idx}
                    type="button"
                    className={`detail-thumb-btn ${selectedImage === idx ? 'is-active' : ''}`}
                    onClick={() => setSelectedImage(idx)}
                    aria-label={`View image ${idx + 1} of ${dish.name}`}
                  >
                    <SmartImage src={img} alt={`${dish.name} view ${idx + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info & Order Panel */}
          <div className="detail-info">
            <div className="detail-badges">
              <span
                className={`badge ${
                  dish.dietary === 'Vegetarian' ? 'badge-veg' : 'badge-nonveg'
                }`}
              >
                {dish.dietary}
              </span>
              <span className="badge badge-gold">{dish.cuisine}</span>
              <span
                className={`badge ${
                  dish.availability === 'Available'
                    ? 'badge-forest'
                    : dish.availability === 'Pre-Order'
                    ? 'badge-warning'
                    : 'badge-danger'
                }`}
              >
                {dish.availability}
              </span>
            </div>

            <h1 className="detail-title">{dish.name}</h1>

            <div className="detail-rating-row">
              <Rating value={dish.rating} count={dish.reviewCount} size={17} />
              <span className="detail-prep">
                <Clock size={15} aria-hidden="true" />
                Prep time: {dish.prepTime}
              </span>
              {dish.portions && <span>• {dish.portions}</span>}
            </div>

            <div className="detail-price-row">
              <span className="detail-price">{formatINR(dish.price)}</span>
              <span className="detail-price-note">Inclusive of fresh eco-friendly packaging</span>
            </div>

            <p className="detail-description">{dish.description}</p>

            <div className="detail-specs-grid">
              <div>
                <span className="spec-label">Cuisine</span>
                <strong>{dish.cuisine}</strong>
              </div>
              <div>
                <span className="spec-label">Spice Profile</span>
                <strong>
                  <Flame size={14} aria-hidden="true" style={{ display: 'inline', verticalAlign: 'middle' }} />{' '}
                  {dish.spiceLevel || 'Balanced'}
                </strong>
              </div>
              <div>
                <span className="spec-label">Nutrition Est.</span>
                <strong>{dish.calories || 'Homestyle Portion'}</strong>
              </div>
            </div>

            {/* Order Controls */}
            <div className="detail-order-bar">
              <div className="qty-stepper" aria-label="Dish quantity">
                <button
                  type="button"
                  className="qty-btn"
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                >
                  <Minus size={16} aria-hidden="true" />
                </button>
                <span className="qty-value">{quantity}</span>
                <button
                  type="button"
                  className="qty-btn"
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((q) => q + 1)}
                >
                  <Plus size={16} aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                className="btn btn-primary btn-lg detail-add-btn"
                disabled={isSoldOut}
                onClick={() => addToCart(dish.id, quantity)}
              >
                <ShoppingBag size={18} aria-hidden="true" />
                {isSoldOut
                  ? 'Currently Sold Out'
                  : `Add to Cart • ${formatINR(dish.price * quantity)}`}
              </button>

              <button
                type="button"
                className={`btn btn-outline btn-lg ${wishlisted ? 'is-wishlisted' : ''}`}
                aria-pressed={wishlisted}
                onClick={() => toggleWishlist(dish.id)}
              >
                <Heart
                  size={18}
                  fill={wishlisted ? '#8C4938' : 'none'}
                  color={wishlisted ? '#8C4938' : 'currentColor'}
                  aria-hidden="true"
                />
                {wishlisted ? 'Saved' : 'Wishlist'}
              </button>
            </div>

            {/* Ingredients */}
            <div className="detail-ingredients card">
              <h2>
                <Sparkles size={17} aria-hidden="true" />
                Crafted With Honest Ingredients
              </h2>
              <ul className="ingredients-list">
                {dish.ingredients.map((ing) => (
                  <li key={ing}>
                    <Check size={14} aria-hidden="true" />
                    <span>{ing}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Chef Card */}
            {chef && (
              <div className="detail-chef-box card">
                <SmartImage src={chef.avatar} alt={chef.name} className="detail-chef-avatar" />
                <div className="detail-chef-copy">
                  <span className="eyebrow">Prepared By</span>
                  <h3>
                    <Link to={`/chefs/${chef.id}`}>{chef.name}</Link>
                  </h3>
                  <p>
                    <MapPin size={13} aria-hidden="true" style={{ display: 'inline' }} />{' '}
                    {chef.neighborhood}, {chef.city} • {chef.experienceYears} yrs experience
                  </p>
                  <Link to={`/chefs/${chef.id}`} className="btn btn-outline btn-sm">
                    Visit Chef Profile
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Reviews Section */}
        <section className="detail-reviews-section">
          <div className="detail-reviews-grid">
            <div className="reviews-list-col">
              <span className="eyebrow">Guest Tasting Notes</span>
              <h2 className="section-title">Customer Reviews ({dish.reviews.length})</h2>
              {dish.reviews.length === 0 ? (
                <div className="card empty-reviews">
                  <p>Be the first to share a tasting note for {dish.name}.</p>
                </div>
              ) : (
                <div className="reviews-stack">
                  {dish.reviews.map((rev) => (
                    <article key={rev.id} className="card review-item">
                      <div className="review-item-head">
                        <div>
                          <strong>{rev.author}</strong>
                          <span className="review-date">{formatDate(rev.date)}</span>
                        </div>
                        <Rating value={rev.rating} showCount={false} />
                      </div>
                      <p>{rev.comment}</p>
                    </article>
                  ))}
                </div>
              )}
            </div>

            <div className="review-form-col">
              <form className="card review-form" onSubmit={handleReviewSubmit} noValidate>
                <h3>Share Your Experience</h3>
                <p className="field-hint">
                  Your review appears immediately in this browser session.
                </p>

                <div className="field">
                  <label htmlFor="rev-author">Your Name</label>
                  <input
                    id="rev-author"
                    type="text"
                    className="input"
                    value={reviewAuthor}
                    onChange={(e) => setReviewAuthor(e.target.value)}
                    placeholder="e.g., Meera Krishnan"
                    required
                  />
                </div>

                <div className="field">
                  <label htmlFor="rev-rating">Rating</label>
                  <select
                    id="rev-rating"
                    className="select"
                    value={reviewRating}
                    onChange={(e) => setReviewRating(Number(e.target.value))}
                  >
                    <option value={5}>5 ★ — Extraordinary</option>
                    <option value={4}>4 ★ — Very Good</option>
                    <option value={3}>3 ★ — Good</option>
                    <option value={2}>2 ★ — Fair</option>
                    <option value={1}>1 ★ — Needs Care</option>
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="rev-comment">Tasting Note</label>
                  <textarea
                    id="rev-comment"
                    className="textarea"
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder="How were the aromas, seasoning, and packaging?"
                    required
                  />
                </div>

                {reviewError && (
                  <p className="field-error" role="alert" style={{ marginBottom: '0.75rem' }}>
                    {reviewError}
                  </p>
                )}

                <button type="submit" className="btn btn-primary">
                  Publish Review
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* Similar Dishes */}
        {similarDishes.length > 0 && (
          <section className="section-tight">
            <div className="section-header">
              <div className="section-header-copy">
                <span className="eyebrow">You Might Also Savour</span>
                <h2 className="section-title">Similar Homemade Dishes</h2>
              </div>
              <Link to="/explore" className="btn btn-outline">
                Explore All
              </Link>
            </div>
            <div className="grid-3">
              {similarDishes.map((sim) => (
                <FoodCard key={sim.id} dish={sim} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
