import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChefHat,
  Clock,
  Flame,
  HeartHandshake,
  Leaf,
  ShieldCheck,
  Sparkles,
  UtensilsCrossed,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { CATEGORIES, CUISINES } from '../data/categories';
import { SEASONAL_COLLECTIONS } from '../data/collections';
import { TESTIMONIALS } from '../data/testimonials';
import { isValidEmail } from '../utils/validators';
import { formatINR } from '../utils/formatters';
import FoodCard from '../components/FoodCard';
import ChefCard from '../components/ChefCard';
import CategoryCard from '../components/CategoryCard';
import Rating from '../components/Rating';
import SmartImage from '../components/SmartImage';

export default function HomePage() {
  useDocumentTitle('', 'Not Just Food. A Story Made at Home. Luxury homemade food marketplace.');
  const { dishes, chefs, subscribeNewsletter, addToCart } = useApp();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');

  const chefOfWeek = chefs.find((c) => c.isChefOfTheWeek) || chefs[0];
  const featuredChefs = chefs.filter((c) => c.isFeatured).slice(0, 4);
  const signatureDishes = dishes.filter((d) => d.isSignature).slice(0, 4);
  const trendingDishes = dishes.filter((d) => d.isTrending).slice(0, 3);
  const customerFavourites = dishes.filter((d) => d.tags?.includes('Customer Favourite')).slice(0, 4);
  const traditionalSpecials = dishes.filter((d) => d.tags?.includes('Traditional') || d.isSpecial).slice(0, 4);
  const newlyAdded = dishes.filter((d) => d.isNew).slice(0, 4);
  const healthyChoices = dishes.filter((d) => d.isHealthy).slice(0, 3);
  const chefOfWeekDish = dishes.find((d) => d.chefId === chefOfWeek?.id);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!isValidEmail(newsletterEmail)) {
      setNewsletterError('Please enter a valid email address.');
      return;
    }
    setNewsletterError('');
    subscribeNewsletter(newsletterEmail);
    setNewsletterEmail('');
  };

  return (
    <div className="home-page">
      {/* 1. Editorial Hero */}
      <section className="hero-section surface-ivory">
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="eyebrow">
              <Sparkles size={14} aria-hidden="true" />
              Curated Homemade Atelier
            </span>
            <h1 className="hero-title">Not Just Food. A Story Made at Home.</h1>
            <p className="hero-description">
              Discover heirloom recipes prepared in small, deliberate batches inside vetted home
              kitchens. Freshly ground spices, pure A2 ghee, and unhurried culinary craft delivered
              from our neighbours’ hearths to your table.
            </p>
            <div className="hero-ctas">
              <Link to="/explore" className="btn btn-primary btn-lg">
                Explore Homemade Food
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link to="/become-a-chef" className="btn btn-outline btn-lg">
                <ChefHat size={18} aria-hidden="true" />
                Become a Home Chef
              </Link>
            </div>

            <dl className="hero-metrics">
              <div>
                <dt>Vetted Home Kitchens</dt>
                <dd>{chefs.length}+ Artisans</dd>
              </div>
              <div>
                <dt>Heirloom Dishes</dt>
                <dd>{dishes.length} Curated</dd>
              </div>
              <div>
                <dt>Average Rating</dt>
                <dd>4.9 ★ Dining Score</dd>
              </div>
            </dl>
          </div>

          <div className="hero-visual">
            <div className="hero-image-frame">
              <SmartImage
                src="https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1200&q=85"
                alt="Artisanal homemade Indian feast served in brass and ceramic vessels"
                className="hero-main-img"
                loading="eager"
                fetchPriority="high"
              />
              <div className="hero-floating-card">
                <span className="badge badge-gold">Today’s Batch</span>
                <strong>{chefOfWeekDish?.name || 'Nizami Saffron Mutton Dum Biryani'}</strong>
                <div className="hero-floating-meta">
                  <span>{chefOfWeek?.name}</span>
                  <span>{formatINR(chefOfWeekDish?.price || 340)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Discover by Cuisine & Budget Ribbon */}
      <section className="section-tight surface-beige discovery-strip">
        <div className="container discovery-strip-inner">
          <div className="discovery-block">
            <span className="eyebrow">Discover by Cuisine</span>
            <div className="pill-scroll-row">
              {CUISINES.map((cuisine) => (
                <Link
                  key={cuisine}
                  to={`/explore?cuisine=${encodeURIComponent(cuisine)}`}
                  className="editorial-pill"
                >
                  {cuisine}
                </Link>
              ))}
            </div>
          </div>

          <div className="discovery-block">
            <span className="eyebrow">Discover by Budget</span>
            <div className="pill-scroll-row">
              <Link to="/explore?maxPrice=250" className="editorial-pill is-gold">
                Under ₹250
              </Link>
              <Link to="/explore?maxPrice=400" className="editorial-pill is-gold">
                ₹250 – ₹400
              </Link>
              <Link to="/explore?category=Healthy%20Meals" className="editorial-pill">
                <Leaf size={13} aria-hidden="true" /> Healthy Choices
              </Link>
              <Link to="/explore?dietary=Vegetarian" className="editorial-pill">
                Pure Vegetarian
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured Food Categories */}
      <section className="section surface-ivory">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Curated Pantry</span>
              <h2 className="section-title">Featured Food Categories</h2>
              <p className="section-subtitle">
                From temple-town morning tiffins to slow-simmered mithai, explore nine soulful
                chapters of homemade Indian cuisine.
              </p>
            </div>
            <Link to="/categories" className="btn btn-outline">
              All Categories <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid-categories">
            {CATEGORIES.slice(0, 6).map((cat) => (
              <CategoryCard
                key={cat.id}
                category={cat}
                dishCount={dishes.filter((d) => d.category === cat.name).length}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Signature Homemade Dishes */}
      <section className="section surface-beige">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Signature Recipes</span>
              <h2 className="section-title">Signature Homemade Dishes</h2>
              <p className="section-subtitle">
                Iconic family recipes perfected over decades and prepared only in numbered daily
                batches.
              </p>
            </div>
            <Link to="/explore" className="btn btn-primary">
              Browse Full Menu <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid-4">
            {signatureDishes.map((dish) => (
              <FoodCard key={dish.id} dish={dish} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Trending Delicacies (Editorial Split Showcase) */}
      <section className="section surface-ivory">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">
                <Flame size={14} aria-hidden="true" /> Most Requested This Week
              </span>
              <h2 className="section-title">Trending Delicacies</h2>
              <p className="section-subtitle">
                Dishes our dining community is ordering, gifting, and talking about right now.
              </p>
            </div>
            <Link to="/explore?sort=popular" className="btn btn-outline">
              View All Trending
            </Link>
          </div>

          <div className="trending-editorial-grid">
            {trendingDishes.map((dish, index) => {
              const chef = chefs.find((c) => c.id === dish.chefId);
              return (
                <article
                  key={dish.id}
                  className={`card card-hover trending-card ${index === 0 ? 'is-lead' : ''}`}
                >
                  <div className="trending-card-media">
                    <SmartImage src={dish.images[0]} alt={dish.name} className="trending-img" />
                    <span className="trending-rank">0{index + 1}</span>
                  </div>
                  <div className="trending-card-body">
                    <div className="food-card-meta">
                      <span className="food-card-cuisine">{dish.cuisine}</span>
                      <Rating value={dish.rating} count={dish.reviewCount} />
                    </div>
                    <h3>
                      <Link to={`/food/${dish.id}`}>{dish.name}</Link>
                    </h3>
                    <p className="trending-desc">{dish.description}</p>
                    <div className="trending-foot">
                      <div>
                        <span className="trending-price">{formatINR(dish.price)}</span>
                        <span className="trending-chef">by {chef?.name}</span>
                      </div>
                      <button
                        type="button"
                        className="btn btn-gold btn-sm"
                        onClick={() => addToCart(dish.id, 1)}
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Chef of the Week Spotlight */}
      {chefOfWeek && (
        <section className="section surface-forest chef-week-section">
          <div className="container chef-week-grid">
            <div className="chef-week-media">
              <SmartImage
                src={chefOfWeek.avatar}
                alt={chefOfWeek.name}
                className="chef-week-portrait"
              />
              <div className="chef-week-badge-box">
                <Award size={18} aria-hidden="true" />
                <span>Chef of the Week</span>
              </div>
            </div>

            <div className="chef-week-content">
              <span className="eyebrow">Artisan Spotlight • {chefOfWeek.city}</span>
              <h2 className="chef-week-name">{chefOfWeek.name}</h2>
              <p className="chef-week-subtitle">{chefOfWeek.title}</p>
              <blockquote className="chef-week-quote">“{chefOfWeek.philosophy}”</blockquote>
              <p className="chef-week-bio">{chefOfWeek.bio}</p>

              <div className="chef-week-highlights">
                {chefOfWeek.highlights.map((h) => (
                  <span key={h} className="chef-highlight-pill">
                    <CheckCircle2 size={14} aria-hidden="true" />
                    {h}
                  </span>
                ))}
              </div>

              <div className="chef-week-actions">
                <Link to={`/chefs/${chefOfWeek.id}`} className="btn btn-gold btn-lg">
                  Explore {chefOfWeek.name.split(' ')[1]}’s Kitchen
                </Link>
                {chefOfWeekDish && (
                  <button
                    type="button"
                    className="btn btn-outline-light btn-lg"
                    onClick={() => addToCart(chefOfWeekDish.id, 1)}
                  >
                    Order Signature ({formatINR(chefOfWeekDish.price)})
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 7. Featured Home Chefs */}
      <section className="section surface-ivory">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">The Hands Behind the Hearth</span>
              <h2 className="section-title">Featured Home Chefs</h2>
              <p className="section-subtitle">
                Verified culinary storytellers sharing generational recipes from spotless home
                kitchens across India.
              </p>
            </div>
            <Link to="/chefs" className="btn btn-outline">
              Meet All Chefs <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid-4">
            {featuredChefs.map((chef) => (
              <ChefCard key={chef.id} chef={chef} />
            ))}
          </div>
        </div>
      </section>

      {/* 8. Seasonal Collections */}
      <section className="section surface-midnight">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Editorial Curations</span>
              <h2 className="section-title">Seasonal Food Collections</h2>
              <p className="section-subtitle">
                Themed menus shaped by winter harvests, coastal spice routes, and festive mithai
                traditions.
              </p>
            </div>
          </div>

          <div className="grid-4">
            {SEASONAL_COLLECTIONS.map((col) => (
              <Link
                key={col.id}
                to={`/explore?collection=${encodeURIComponent(col.filterTag)}`}
                className="collection-card"
              >
                <div className="collection-media">
                  <SmartImage src={col.image} alt={col.title} className="collection-img" />
                  <div className="collection-scrim" aria-hidden="true" />
                </div>
                <div className="collection-body">
                  <span className="eyebrow">{col.season}</span>
                  <h3>{col.title}</h3>
                  <p>{col.subtitle}</p>
                  <span className="collection-link">
                    View Collection <ArrowRight size={14} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Customer Favourites & Traditional Homemade Specials */}
      <section className="section surface-beige">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Beloved Classics</span>
              <h2 className="section-title">Customer Favourites</h2>
              <p className="section-subtitle">
                Highest-reordered dishes celebrated for consistency, purity, and unmistakable
                homestyle warmth.
              </p>
            </div>
            <Link to="/explore?sort=rating" className="btn btn-outline">
              Top Rated Dishes
            </Link>
          </div>

          <div className="grid-4">
            {customerFavourites.map((dish) => (
              <FoodCard key={dish.id} dish={dish} />
            ))}
          </div>
        </div>
      </section>

      <section className="section surface-ivory">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Heirloom Pantry</span>
              <h2 className="section-title">Traditional Homemade Specials</h2>
              <p className="section-subtitle">
                Time-honoured festive delicacies and regional classics made without shortcuts.
              </p>
            </div>
            <Link to="/explore?category=Chef%20Specials" className="btn btn-outline">
              Explore Specials
            </Link>
          </div>

          <div className="grid-4">
            {traditionalSpecials.map((dish) => (
              <FoodCard key={dish.id} dish={dish} />
            ))}
          </div>
        </div>
      </section>

      {/* 10. Newly Added Dishes & Healthy Choices */}
      <section className="section surface-beige">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Fresh From the Kitchen</span>
              <h2 className="section-title">Newly Added Dishes</h2>
              <p className="section-subtitle">
                This week’s newest small-batch creations alongside mindful healthy choices.
              </p>
            </div>
            <Link to="/explore?sort=newest" className="btn btn-outline">
              See What’s New
            </Link>
          </div>

          <div className="grid-4">
            {newlyAdded.map((dish) => (
              <FoodCard key={dish.id} dish={dish} />
            ))}
          </div>

          <div className="healthy-callout card">
            <div className="healthy-callout-copy">
              <span className="eyebrow">
                <Leaf size={14} aria-hidden="true" /> Mindful Eating
              </span>
              <h3>Daily Healthy Choices</h3>
              <p>
                Sprouted millets, cold-pressed oils, and zero refined sugars—crafted for balanced
                weekday lunches.
              </p>
              <Link to="/explore?category=Healthy%20Meals" className="btn btn-primary btn-sm">
                Explore Healthy Meals
              </Link>
            </div>
            <div className="healthy-callout-list">
              {healthyChoices.map((dish) => (
                <Link key={dish.id} to={`/food/${dish.id}`} className="healthy-mini-card">
                  <SmartImage src={dish.images[0]} alt={dish.name} className="healthy-mini-img" />
                  <div>
                    <strong>{dish.name}</strong>
                    <span>
                      {formatINR(dish.price)} • {dish.calories}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 11. Why Choose HOME CHEF */}
      <section className="section surface-ivory">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Our Standards</span>
              <h2 className="section-title">Why Choose HOME CHEF</h2>
              <p className="section-subtitle">
                Every kitchen is personally reviewed for sanitation, ingredient provenance, and
                uncompromising culinary grace.
              </p>
            </div>
          </div>

          <div className="grid-4">
            <article className="pillar-card card">
              <div className="pillar-icon">
                <ShieldCheck size={24} aria-hidden="true" />
              </div>
              <h3>Vetted Home Kitchens</h3>
              <p>
                In-person hygiene checks, clean cookware audits, and verified local food-safety
                compliance for every partner cook.
              </p>
            </article>
            <article className="pillar-card card">
              <div className="pillar-icon">
                <UtensilsCrossed size={24} aria-hidden="true" />
              </div>
              <h3>Pure Heirloom Ingredients</h3>
              <p>
                Cold-pressed oils, A2 bilona ghee, single-origin spices, and zero artificial colour
                or commercial flavour enhancers.
              </p>
            </article>
            <article className="pillar-card card">
              <div className="pillar-icon">
                <Clock size={24} aria-hidden="true" />
              </div>
              <h3>Small-Batch Freshness</h3>
              <p>
                Cooked in numbered batches right before dispatch—never mass-produced in industrial
                commissaries.
              </p>
            </article>
            <article className="pillar-card card">
              <div className="pillar-icon">
                <HeartHandshake size={24} aria-hidden="true" />
              </div>
              <h3>Empowering Home Artisans</h3>
              <p>
                Direct patronage that celebrates regional culinary custodians and helps home cooks
                build thriving independent ateliers.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* 12. Customer Testimonials */}
      <section className="section surface-beige">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Dining Notes</span>
              <h2 className="section-title">Stories From Our Tables</h2>
            </div>
          </div>

          <div className="grid-3">
            {TESTIMONIALS.map((item) => (
              <blockquote key={item.id} className="card testimonial-card">
                <Rating value={item.rating} showCount={false} />
                <p className="testimonial-quote">“{item.quote}”</p>
                <footer className="testimonial-footer">
                  <strong>{item.name}</strong>
                  <span>
                    {item.role} • {item.city}
                  </span>
                  <small>Ordered: {item.dishOrdered}</small>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 13. Become a Chef Promotional Banner */}
      <section className="section surface-forest promo-chef-section">
        <div className="container promo-chef-grid">
          <div className="promo-chef-copy">
            <span className="eyebrow">Open Your Kitchen Atelier</span>
            <h2 className="section-title">Share Your Family Recipes With Your City</h2>
            <p className="section-subtitle">
              Cook on your own schedule, set your own batch sizes and pricing, and earn dignified
              income doing what your family has loved for generations.
            </p>
            <div className="promo-chef-actions">
              <Link to="/become-a-chef" className="btn btn-gold btn-lg">
                Apply to Become a Home Chef
              </Link>
              <Link to="/chef-dashboard" className="btn btn-outline-light btn-lg">
                Preview Chef Dashboard
              </Link>
            </div>
          </div>

          <div className="promo-chef-visual">
            <SmartImage
              src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1000&q=80"
              alt="Clean sunlit home chef kitchen counter with brass bowls and spices"
              className="promo-chef-img"
            />
          </div>
        </div>
      </section>

      {/* 14. Newsletter Subscription */}
      <section className="section surface-ivory">
        <div className="container-narrow newsletter-box card">
          <span className="eyebrow">The Sunday Table Dispatch</span>
          <h2 className="section-title">Be First at the Weekend Feast</h2>
          <p className="section-subtitle">
            Receive curated seasonal menus, limited festive mithai drops, and intimate stories from
            India’s finest home kitchens.
          </p>

          <form onSubmit={handleNewsletterSubmit} className="newsletter-inline-form" noValidate>
            <div className="newsletter-input-group">
              <label htmlFor="home-newsletter-email" className="visually-hidden">
                Email address
              </label>
              <input
                id="home-newsletter-email"
                type="email"
                className="input"
                placeholder="Enter your email address"
                value={newsletterEmail}
                onChange={(e) => {
                  setNewsletterEmail(e.target.value);
                  if (newsletterError) setNewsletterError('');
                }}
                autoComplete="email"
                aria-invalid={Boolean(newsletterError)}
                aria-describedby={newsletterError ? 'home-newsletter-error' : undefined}
              />
              <button type="submit" className="btn btn-primary btn-lg">
                Subscribe
              </button>
            </div>
            {newsletterError && (
              <p id="home-newsletter-error" className="field-error" role="alert">
                {newsletterError}
              </p>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}
