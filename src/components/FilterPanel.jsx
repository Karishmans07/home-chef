import { SlidersHorizontal, RotateCcw } from 'lucide-react';
import { CATEGORIES, CUISINES } from '../data/categories';

export default function FilterPanel({ filters, onChange, onReset, totalResults }) {
  const update = (key, val) => onChange({ ...filters, [key]: val });

  return (
    <aside className="filter-panel card" aria-label="Food filters">
      <div className="filter-panel-header">
        <div className="filter-panel-title-wrap">
          <SlidersHorizontal size={18} aria-hidden="true" />
          <h2>Refine Selection</h2>
        </div>
        <button type="button" className="btn btn-ghost btn-sm" onClick={onReset}>
          <RotateCcw size={14} aria-hidden="true" />
          Reset
        </button>
      </div>

      <p className="filter-results-meta">
        Showing <strong>{totalResults}</strong> curated homemade dishes
      </p>

      <div className="filter-group">
        <label htmlFor="filter-category">Category</label>
        <select
          id="filter-category"
          className="select"
          value={filters.category}
          onChange={(e) => update('category', e.target.value)}
        >
          <option value="All">All Categories</option>
          {CATEGORIES.map((cat) => (
            <option key={cat.id} value={cat.name}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="filter-cuisine">Regional Cuisine</label>
        <select
          id="filter-cuisine"
          className="select"
          value={filters.cuisine}
          onChange={(e) => update('cuisine', e.target.value)}
        >
          <option value="All">All Cuisines</option>
          {CUISINES.map((cuisine) => (
            <option key={cuisine} value={cuisine}>
              {cuisine}
            </option>
          ))}
        </select>
      </div>

      <fieldset className="filter-fieldset">
        <legend>Dietary Preference</legend>
        <div className="radio-pill-group">
          {['All', 'Vegetarian', 'Non-Vegetarian'].map((opt) => (
            <label key={opt} className={`radio-pill ${filters.dietary === opt ? 'is-selected' : ''}`}>
              <input
                type="radio"
                name="dietary"
                value={opt}
                checked={filters.dietary === opt}
                onChange={(e) => update('dietary', e.target.value)}
              />
              <span>{opt}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="filter-group">
        <label htmlFor="filter-price">
          Maximum Price: <strong>₹{filters.maxPrice}</strong>
        </label>
        <input
          id="filter-price"
          type="range"
          min="200"
          max="700"
          step="25"
          value={filters.maxPrice}
          onChange={(e) => update('maxPrice', Number(e.target.value))}
          className="price-range"
        />
        <div className="price-presets">
          {[
            { label: 'Under ₹250', val: 250 },
            { label: 'Under ₹400', val: 400 },
            { label: 'All Budgets', val: 700 },
          ].map((preset) => (
            <button
              key={preset.val}
              type="button"
              className={`chip-btn ${filters.maxPrice === preset.val ? 'is-active' : ''}`}
              onClick={() => update('maxPrice', preset.val)}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <label htmlFor="filter-rating">Minimum Rating</label>
        <select
          id="filter-rating"
          className="select"
          value={filters.minRating}
          onChange={(e) => update('minRating', Number(e.target.value))}
        >
          <option value={0}>Any Rating</option>
          <option value={4.5}>4.5★ &amp; above</option>
          <option value={4.8}>4.8★ &amp; above</option>
          <option value={4.9}>4.9★ Artisan Elite</option>
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="filter-availability">Kitchen Availability</label>
        <select
          id="filter-availability"
          className="select"
          value={filters.availability}
          onChange={(e) => update('availability', e.target.value)}
        >
          <option value="All">All Statuses</option>
          <option value="Available">Available Today</option>
          <option value="Pre-Order">Pre-Order Batches</option>
        </select>
      </div>
    </aside>
  );
}
