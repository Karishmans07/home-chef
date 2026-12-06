import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  Heart,
  MapPin,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { formatDate } from '../utils/formatters';
import Rating from '../components/Rating';
import FoodCard from '../components/FoodCard';
import SmartImage from '../components/SmartImage';

export default function ChefProfilePage() {
  const { id } = useParams();
  const { chefs, dishes, followedChefIds, toggleFollowChef } = useApp();

  const chef = chefs.find((c) => c.id === id);
  useDocumentTitle(chef ? chef.name : 'Chef Not Found', chef?.bio);

  if (!chef) {
    return (
      <div className="section surface-ivory">
        <div className="container empty-state card">
          <h1>Chef Profile Not Found</h1>
          <p>We could not locate this home chef atelier.</p>
          <Link to="/chefs" className="btn btn-primary">
            Browse All Chefs
          </Link>
        </div>
      </div>
    );
  }

  const chefDishes = dishes.filter((d) => d.chefId === chef.id);
  const isFollowing = followedChefIds.includes(chef.id);

  return (
    <div className="chef-profile-page surface-ivory">
      <div className="chef-hero-banner">
        <SmartImage
          src={chef.kitchenImage}
          alt={`${chef.name}'s kitchen`}
          className="chef-hero-bg"
          loading="eager"
        />
        <div className="chef-hero-scrim" aria-hidden="true" />
      </div>

      <div className="container chef-profile-container">
        <div className="chef-profile-card card">
          <div className="chef-profile-top">
            <SmartImage
              src={chef.avatar}
              alt={chef.name}
              className="chef-profile-portrait"
              loading="eager"
            />

            <div className="chef-profile-header-info">
              <Link to="/chefs" className="breadcrumb-back" style={{ marginBottom: '0.5rem' }}>
                <ArrowLeft size={15} aria-hidden="true" /> All Home Chefs
              </Link>

              <div className="chef-profile-badges">
                {chef.verified && (
                  <span className="badge badge-veg">
                    <ShieldCheck size={13} aria-hidden="true" /> Verified Kitchen
                  </span>
                )}
                {chef.isChefOfTheWeek && (
                  <span className="badge badge-gold">
                    <Award size={13} aria-hidden="true" /> Chef of the Week
                  </span>
                )}
                <span className="badge badge-forest">{chef.availability}</span>
              </div>

              <h1>{chef.name}</h1>
              <p className="chef-profile-subtitle">{chef.title}</p>

              <div className="chef-profile-meta">
                <span>
                  <MapPin size={15} aria-hidden="true" />
                  {chef.neighborhood}, {chef.city}
                </span>
                <Rating value={chef.rating} count={chef.reviewCount} size={16} />
                <span>
                  <Users size={15} aria-hidden="true" />
                  {chef.followers.toLocaleString('en-IN')} followers
                </span>
              </div>
            </div>

            <div className="chef-profile-cta">
              <button
                type="button"
                className={`btn btn-lg ${isFollowing ? 'btn-primary' : 'btn-gold'}`}
                aria-pressed={isFollowing}
                onClick={() => toggleFollowChef(chef.id)}
              >
                <Heart
                  size={17}
                  fill={isFollowing ? 'currentColor' : 'none'}
                  aria-hidden="true"
                />
                {isFollowing ? 'Following Chef' : 'Follow / Favourite Chef'}
              </button>
            </div>
          </div>

          <div className="chef-profile-story-grid">
            <div>
              <span className="eyebrow">Introduction</span>
              <p className="chef-profile-bio">{chef.bio}</p>
            </div>
            <div className="chef-philosophy-box">
              <span className="eyebrow">Cooking Philosophy</span>
              <blockquote>“{chef.philosophy}”</blockquote>
            </div>
          </div>

          <div className="chef-specialties-row">
            <div>
              <span className="spec-label">Cuisine Specialties</span>
              <div className="pill-row">
                {chef.cuisineSpecialty.map((c) => (
                  <span key={c} className="badge badge-gold">
                    {c}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <span className="spec-label">Kitchen Standards</span>
              <div className="pill-row">
                {chef.highlights.map((h) => (
                  <span key={h} className="tag-chip">
                    <CheckCircle2 size={13} aria-hidden="true" /> {h}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Chef's Menu */}
        <section className="section-tight">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">From This Kitchen</span>
              <h2 className="section-title">Homemade Menu ({chefDishes.length})</h2>
            </div>
          </div>

          {chefDishes.length === 0 ? (
            <div className="card empty-state">
              <p>This chef is currently curating next week’s seasonal batch.</p>
            </div>
          ) : (
            <div className="grid-3">
              {chefDishes.map((dish) => (
                <FoodCard key={dish.id} dish={dish} />
              ))}
            </div>
          )}
        </section>

        {/* Chef Reviews */}
        <section className="section-tight">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Community Praise</span>
              <h2 className="section-title">Guest Reviews</h2>
            </div>
          </div>

          <div className="grid-2">
            {chef.reviews.map((rev) => (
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
        </section>
      </div>
    </div>
  );
}
