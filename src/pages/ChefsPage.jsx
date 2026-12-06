import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, ChefHat } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import SearchBar from '../components/SearchBar';
import ChefCard from '../components/ChefCard';
import SmartImage from '../components/SmartImage';

export default function ChefsPage() {
  useDocumentTitle('Our Home Chefs', 'Meet the verified culinary artisans behind HOME CHEF.');
  const { chefs, dishes } = useApp();
  const [query, setQuery] = useState('');
  const [cityFilter, setCityFilter] = useState('All');
  const [availabilityFilter, setAvailabilityFilter] = useState('All');

  const cities = useMemo(() => ['All', ...new Set(chefs.map((c) => c.city))], [chefs]);
  const chefOfWeek = chefs.find((c) => c.isChefOfTheWeek) || chefs[0];

  const filteredChefs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return chefs.filter((chef) => {
      const matchesQuery =
        !q ||
        chef.name.toLowerCase().includes(q) ||
        chef.title.toLowerCase().includes(q) ||
        chef.cuisineSpecialty.some((c) => c.toLowerCase().includes(q)) ||
        chef.city.toLowerCase().includes(q);
      const matchesCity = cityFilter === 'All' || chef.city === cityFilter;
      const matchesAvail =
        availabilityFilter === 'All' || chef.availability === availabilityFilter;
      return matchesQuery && matchesCity && matchesAvail;
    });
  }, [availabilityFilter, chefs, cityFilter, query]);

  return (
    <div className="chefs-page surface-ivory">
      <section className="page-banner surface-forest">
        <div className="container">
          <span className="eyebrow">The Culinary Atelier</span>
          <h1 className="page-banner-title">Our Home Chefs</h1>
          <p className="page-banner-sub">
            Meet the custodians of heirloom regional kitchens—each personally vetted for hygiene,
            craft, and heartfelt hospitality.
          </p>
        </div>
      </section>

      {/* Chef of the Week Banner */}
      {chefOfWeek && (
        <section className="section-tight surface-beige">
          <div className="container">
            <div className="chef-spotlight-card card">
              <div className="chef-spotlight-media">
                <SmartImage src={chefOfWeek.avatar} alt={chefOfWeek.name} />
              </div>
              <div className="chef-spotlight-body">
                <span className="badge badge-gold">
                  <Award size={13} aria-hidden="true" />
                  Chef of the Week
                </span>
                <h2>{chefOfWeek.name}</h2>
                <p className="chef-spotlight-role">
                  {chefOfWeek.title} • {chefOfWeek.neighborhood}, {chefOfWeek.city}
                </p>
                <p>{chefOfWeek.bio}</p>
                <div className="chef-spotlight-dishes">
                  <span>
                    {dishes.filter((d) => d.chefId === chefOfWeek.id).length} active dishes on menu
                  </span>
                  <Link to={`/chefs/${chefOfWeek.id}`} className="btn btn-primary btn-sm">
                    Explore Kitchen &amp; Menu
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="section-tight">
        <div className="container">
          <div className="chefs-toolbar">
            <SearchBar
              value={query}
              onChange={setQuery}
              onSubmit={() => {}}
              placeholder="Search by chef name, city, or specialty cuisine..."
              label="Search home chefs"
            />

            <div className="chefs-filters">
              <label htmlFor="chef-city-filter" className="visually-hidden">
                Filter by city
              </label>
              <select
                id="chef-city-filter"
                className="select"
                value={cityFilter}
                onChange={(e) => setCityFilter(e.target.value)}
              >
                {cities.map((c) => (
                  <option key={c} value={c}>
                    {c === 'All' ? 'All Cities' : c}
                  </option>
                ))}
              </select>

              <label htmlFor="chef-avail-filter" className="visually-hidden">
                Filter by availability
              </label>
              <select
                id="chef-avail-filter"
                className="select"
                value={availabilityFilter}
                onChange={(e) => setAvailabilityFilter(e.target.value)}
              >
                <option value="All">All Availability</option>
                <option value="Available Today">Available Today</option>
                <option value="Pre-Order Only">Pre-Order Only</option>
              </select>
            </div>
          </div>

          {filteredChefs.length === 0 ? (
            <div className="empty-state card">
              <ChefHat size={40} className="empty-state-icon" aria-hidden="true" />
              <h2>No chefs match those criteria</h2>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  setQuery('');
                  setCityFilter('All');
                  setAvailabilityFilter('All');
                }}
              >
                Show All Chefs
              </button>
            </div>
          ) : (
            <div className="grid-3">
              {filteredChefs.map((chef) => (
                <ChefCard key={chef.id} chef={chef} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
