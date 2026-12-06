import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SmartImage from './SmartImage';

export default function CategoryCard({ category, dishCount }) {
  return (
    <Link
      to={`/explore?category=${encodeURIComponent(category.name)}`}
      className="card card-hover category-card"
    >
      <div className="category-card-media">
        <SmartImage src={category.image} alt={category.name} className="category-card-img" />
        <div className="category-card-scrim" aria-hidden="true" />
        <div className="category-card-overlay">
          {typeof dishCount === 'number' && (
            <span className="category-count">{dishCount} dishes</span>
          )}
          <h3 className="category-card-title">{category.name}</h3>
          <p className="category-card-tagline">{category.tagline}</p>
          <span className="category-card-cta">
            Explore <ArrowRight size={14} aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}
