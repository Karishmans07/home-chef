import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { useApp } from '../context/AppContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import SmartImage from '../components/SmartImage';

export default function CategoriesPage() {
  useDocumentTitle('Food Categories', 'Browse homemade Indian food by culinary tradition and dietary craft.');
  const { dishes } = useApp();

  return (
    <div className="categories-page surface-ivory">
      <section className="page-banner surface-forest">
        <div className="container">
          <span className="eyebrow">Culinary Directory</span>
          <h1 className="page-banner-title">Explore by Category</h1>
          <p className="page-banner-sub">
            Nine thoughtfully curated chapters spanning heirloom South &amp; North Indian meals,
            wholesome millet bowls, artisanal snacks, and brass-kadai mithai.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="categories-editorial-grid">
            {CATEGORIES.map((cat) => {
              const matching = dishes.filter(
                (d) =>
                  d.category === cat.name ||
                  (cat.name === 'Vegetarian' && d.dietary === 'Vegetarian') ||
                  (cat.name === 'Non-Vegetarian' && d.dietary === 'Non-Vegetarian') ||
                  (cat.name === 'Chef Specials' && d.isSpecial)
              );

              return (
                <article key={cat.id} className="card card-hover category-detail-card">
                  <div className="category-detail-media">
                    <SmartImage src={cat.image} alt={cat.name} />
                    <span className="category-detail-count">{matching.length} dishes</span>
                  </div>
                  <div className="category-detail-body">
                    <h2>{cat.name}</h2>
                    <p className="category-detail-tagline">{cat.tagline}</p>
                    <p className="category-detail-desc">{cat.description}</p>
                    <Link
                      to={`/explore?category=${encodeURIComponent(cat.name)}`}
                      className="btn btn-outline btn-sm"
                    >
                      Explore {cat.name} <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
