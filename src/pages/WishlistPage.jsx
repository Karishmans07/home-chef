import { Link } from 'react-router-dom';
import { Heart, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import FoodCard from '../components/FoodCard';
import ChefCard from '../components/ChefCard';

export default function WishlistPage() {
  useDocumentTitle('Saved Wishlist', 'Your saved homemade dishes and favourite home chefs.');
  const { dishes, chefs, wishlistIds, followedChefIds } = useApp();

  const savedDishes = dishes.filter((d) => wishlistIds.includes(d.id));
  const savedChefs = chefs.filter((c) => followedChefIds.includes(c.id));

  return (
    <div className="wishlist-page surface-ivory">
      <section className="page-banner surface-forest">
        <div className="container">
          <span className="eyebrow">Personal Pantry</span>
          <h1 className="page-banner-title">Your Saved Wishlist</h1>
          <p className="page-banner-sub">
            Revisit the homemade dishes and artisan kitchens you love most.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Saved Dishes ({savedDishes.length})</span>
              <h2 className="section-title">Dishes on Your Table List</h2>
            </div>
            <Link to="/explore" className="btn btn-outline">
              Explore More Food <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          {savedDishes.length === 0 ? (
            <div className="empty-state card" style={{ marginBottom: '3rem' }}>
              <Heart size={42} className="empty-state-icon" aria-hidden="true" />
              <h2>Your dish wishlist is empty</h2>
              <p>Tap the heart icon on any dish to save it for weekend orders.</p>
              <Link to="/explore" className="btn btn-primary">
                Browse Homemade Dishes
              </Link>
            </div>
          ) : (
            <div className="grid-4" style={{ marginBottom: '3.5rem' }}>
              {savedDishes.map((dish) => (
                <FoodCard key={dish.id} dish={dish} />
              ))}
            </div>
          )}

          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Followed Kitchens ({savedChefs.length})</span>
              <h2 className="section-title">Favourite Home Chefs</h2>
            </div>
            <Link to="/chefs" className="btn btn-outline">
              Discover Chefs
            </Link>
          </div>

          {savedChefs.length === 0 ? (
            <div className="empty-state card">
              <p>You haven’t followed any home chefs yet.</p>
              <Link to="/chefs" className="btn btn-outline">
                Meet Our Home Chefs
              </Link>
            </div>
          ) : (
            <div className="grid-3">
              {savedChefs.map((chef) => (
                <ChefCard key={chef.id} chef={chef} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
