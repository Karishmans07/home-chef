import { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, Utensils } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { CATEGORIES } from '../data/categories';
import SearchBar from '../components/SearchBar';
import FilterPanel from '../components/FilterPanel';
import FoodCard from '../components/FoodCard';

const DEFAULT_FILTERS = {
  category: 'All',
  cuisine: 'All',
  dietary: 'All',
  maxPrice: 700,
  minRating: 0,
  availability: 'All',
};

export default function ExploreFoodPage() {
  useDocumentTitle('Explore Homemade Food', 'Search, filter, and discover authentic homemade dishes.');
  const { dishes, chefs } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();

  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [sortBy, setSortBy] = useState(searchParams.get('sort') || 'popular');
  const [collectionFilter, setCollectionFilter] = useState(searchParams.get('collection') || '');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const [filters, setFilters] = useState({
    ...DEFAULT_FILTERS,
    category: searchParams.get('category') || 'All',
    cuisine: searchParams.get('cuisine') || 'All',
    dietary: searchParams.get('dietary') || 'All',
    maxPrice: Number(searchParams.get('maxPrice')) || 700,
  });

  useEffect(() => {
    setSearchQuery(searchParams.get('q') || '');
    setCollectionFilter(searchParams.get('collection') || '');
    setSortBy(searchParams.get('sort') || 'popular');
    setFilters((prev) => ({
      ...prev,
      category: searchParams.get('category') || prev.category,
      cuisine: searchParams.get('cuisine') || prev.cuisine,
      dietary: searchParams.get('dietary') || prev.dietary,
      maxPrice: Number(searchParams.get('maxPrice')) || prev.maxPrice,
    }));
  }, [searchParams]);

  const handleReset = () => {
    setFilters(DEFAULT_FILTERS);
    setSearchQuery('');
    setCollectionFilter('');
    setSortBy('popular');
    setSearchParams({});
  };

  const filteredDishes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const matched = dishes.filter((dish) => {
      const chef = chefs.find((c) => c.id === dish.chefId);
      const matchesQuery =
        !q ||
        dish.name.toLowerCase().includes(q) ||
        dish.cuisine.toLowerCase().includes(q) ||
        dish.category.toLowerCase().includes(q) ||
        dish.description.toLowerCase().includes(q) ||
        (chef && chef.name.toLowerCase().includes(q));

      const matchesCategory =
        filters.category === 'All' ||
        dish.category === filters.category ||
        (filters.category === 'Vegetarian' && dish.dietary === 'Vegetarian') ||
        (filters.category === 'Non-Vegetarian' && dish.dietary === 'Non-Vegetarian') ||
        (filters.category === 'Chef Specials' && dish.isSpecial);

      const matchesCuisine = filters.cuisine === 'All' || dish.cuisine === filters.cuisine;
      const matchesDietary = filters.dietary === 'All' || dish.dietary === filters.dietary;
      const matchesPrice = dish.price <= filters.maxPrice;
      const matchesRating = dish.rating >= filters.minRating;
      const matchesAvailability =
        filters.availability === 'All' || dish.availability === filters.availability;
      const matchesCollection =
        !collectionFilter || dish.seasonalCollection === collectionFilter;

      return (
        matchesQuery &&
        matchesCategory &&
        matchesCuisine &&
        matchesDietary &&
        matchesPrice &&
        matchesRating &&
        matchesAvailability &&
        matchesCollection
      );
    });

    return [...matched].sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating || b.reviewCount - a.reviewCount;
      if (sortBy === 'newest') return Number(b.isNew) - Number(a.isNew);
      return b.reviewCount - a.reviewCount;
    });
  }, [chefs, collectionFilter, dishes, filters, searchQuery, sortBy]);

  return (
    <div className="explore-page surface-ivory">
      <section className="page-banner surface-forest">
        <div className="container">
          <span className="eyebrow">The Marketplace</span>
          <h1 className="page-banner-title">Explore Homemade Food</h1>
          <p className="page-banner-sub">
            Discover regional specialties, heirloom sweets, and nourishing daily meals crafted in
            small batches by verified home cooks.
          </p>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          {/* Category Quick Navigation */}
          <nav aria-label="Food categories" className="category-pill-bar">
            <button
              type="button"
              className={`cat-pill ${filters.category === 'All' ? 'is-active' : ''}`}
              onClick={() => setFilters((f) => ({ ...f, category: 'All' }))}
            >
              All Dishes
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`cat-pill ${filters.category === cat.name ? 'is-active' : ''}`}
                onClick={() => setFilters((f) => ({ ...f, category: cat.name }))}
              >
                {cat.name}
              </button>
            ))}
          </nav>

          {/* Search & Sort Toolbar */}
          <div className="explore-toolbar">
            <SearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              onSubmit={() => {}}
              placeholder="Search dish, ingredient, or home chef name..."
            />

            <div className="explore-toolbar-right">
              <button
                type="button"
                className="btn btn-outline mobile-filter-btn"
                aria-expanded={mobileFiltersOpen}
                onClick={() => setMobileFiltersOpen((prev) => !prev)}
              >
                <SlidersHorizontal size={16} aria-hidden="true" />
                Filters
              </button>

              <div className="sort-select-wrap">
                <label htmlFor="explore-sort" className="visually-hidden">
                  Sort dishes
                </label>
                <select
                  id="explore-sort"
                  className="select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="popular">Sort: Most Popular</option>
                  <option value="rating">Sort: Highest Rated</option>
                  <option value="price-asc">Sort: Price Low to High</option>
                  <option value="price-desc">Sort: Price High to Low</option>
                  <option value="newest">Sort: Recently Added</option>
                </select>
              </div>
            </div>
          </div>

          {collectionFilter && (
            <div className="active-collection-bar">
              <span>
                Showing seasonal collection: <strong>{collectionFilter.replace('-', ' ')}</strong>
              </span>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setCollectionFilter('')}
              >
                Clear Collection
              </button>
            </div>
          )}

          {/* Main Grid: Filter Sidebar + Results */}
          <div className="explore-layout">
            <div className={`explore-sidebar-wrap ${mobileFiltersOpen ? 'is-open' : ''}`}>
              <FilterPanel
                filters={filters}
                onChange={setFilters}
                onReset={handleReset}
                totalResults={filteredDishes.length}
              />
            </div>

            <div className="explore-results">
              {filteredDishes.length === 0 ? (
                <div className="empty-state card">
                  <Utensils size={40} className="empty-state-icon" aria-hidden="true" />
                  <h2>No matching homemade dishes</h2>
                  <p>
                    Try broadening your price ceiling, clearing the search query, or exploring
                    another regional cuisine.
                  </p>
                  <button type="button" className="btn btn-primary" onClick={handleReset}>
                    Reset All Filters
                  </button>
                </div>
              ) : (
                <div className="grid-3">
                  {filteredDishes.map((dish) => (
                    <FoodCard key={dish.id} dish={dish} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
