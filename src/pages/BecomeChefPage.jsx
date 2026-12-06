import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChefHat, CheckCircle2, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { CUISINES } from '../data/categories';

export default function BecomeChefPage() {
  useDocumentTitle('Become a Home Chef', 'Apply to share your regional homemade recipes on HOME CHEF.');
  const { addChefApplication } = useApp();

  const [name, setName] = useState('');
  const [city, setCity] = useState('Bengaluru');
  const [neighborhood, setNeighborhood] = useState('');
  const [cuisine, setCuisine] = useState(CUISINES[0]);
  const [specialtyTitle, setSpecialtyTitle] = useState('');
  const [experienceYears, setExperienceYears] = useState(8);
  const [bio, setBio] = useState('');
  const [philosophy, setPhilosophy] = useState('');
  const [errors, setErrors] = useState({});
  const [createdChef, setCreatedChef] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (name.trim().length < 2) next.name = 'Please enter your name.';
    if (neighborhood.trim().length < 2) next.neighborhood = 'Please enter your neighbourhood.';
    if (bio.trim().length < 15) next.bio = 'Share a short culinary bio (at least 15 characters).';

    if (Object.keys(next).length) {
      setErrors(next);
      return;
    }

    setErrors({});
    const chef = addChefApplication({
      name,
      city,
      neighborhood,
      cuisine,
      specialtyTitle,
      experienceYears,
      bio,
      philosophy,
    });
    setCreatedChef(chef);
  };

  return (
    <div className="become-chef-page surface-ivory">
      <section className="page-banner surface-forest">
        <div className="container">
          <span className="eyebrow">Partner With Us</span>
          <h1 className="page-banner-title">Open Your Home Kitchen Atelier</h1>
          <p className="page-banner-sub">
            Join India’s most thoughtful community of home cooks. Cook on your own rhythm, honour
            your heritage, and delight neighbours who value authentic homemade food.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container become-chef-grid">
          <div className="become-chef-benefits">
            <span className="eyebrow">Why Chefs Love HOME CHEF</span>
            <h2 className="section-title">Crafted Around Your Home Rhythm</h2>

            <ul className="benefits-list">
              <li>
                <Sparkles size={18} aria-hidden="true" />
                <div>
                  <strong>Zero Industrial Pressure</strong>
                  <span>Accept only the number of portions you wish to cook each day.</span>
                </div>
              </li>
              <li>
                <Sparkles size={18} aria-hidden="true" />
                <div>
                  <strong>Editorial Storytelling</strong>
                  <span>We showcase your portrait, cooking philosophy, and family heritage.</span>
                </div>
              </li>
              <li>
                <Sparkles size={18} aria-hidden="true" />
                <div>
                  <strong>Dedicated Studio Dashboard</strong>
                  <span>Manage dishes, pricing, availability, and orders from one clean screen.</span>
                </div>
              </li>
            </ul>

            <div className="card surface-beige" style={{ padding: '1.35rem', marginTop: '1.5rem' }}>
              <h3>Want to test the tools first?</h3>
              <p style={{ marginBlock: '0.5rem 1rem', fontSize: 'var(--text-sm)' }}>
                Explore our live frontend Chef Studio right away with sample dishes and orders.
              </p>
              <Link to="/chef-dashboard" className="btn btn-outline btn-sm">
                <ChefHat size={15} aria-hidden="true" /> Preview Chef Dashboard
              </Link>
            </div>
          </div>

          <div className="card become-chef-form-card">
            {createdChef ? (
              <div className="confirmation-card" style={{ padding: '1rem 0' }}>
                <div className="confirmation-icon">
                  <CheckCircle2 size={40} aria-hidden="true" />
                </div>
                <h2>Application Registered (Demo)</h2>
                <p>
                  <strong>{createdChef.name}</strong> has been added to our marketplace directory
                  as pending verification. You can inspect or verify your profile in the Admin
                  Console or view your Chef Page now.
                </p>
                <div className="confirmation-actions">
                  <Link to={`/chefs/${createdChef.id}`} className="btn btn-primary">
                    View Your Chef Page
                  </Link>
                  <Link to="/admin" className="btn btn-outline">
                    Review in Admin Console
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <h2>Home Chef Application</h2>
                <p className="field-hint" style={{ marginBottom: '1.25rem' }}>
                  Submits locally to the demo marketplace so you can preview your listing live.
                </p>

                <div className="two-col-fields">
                  <div className="field">
                    <label htmlFor="bc-name">Your Full Name</label>
                    <input
                      id="bc-name"
                      type="text"
                      className="input"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Shalini Deshpande"
                      required
                    />
                    {errors.name && <span className="field-error">{errors.name}</span>}
                  </div>

                  <div className="field">
                    <label htmlFor="bc-title">Culinary Title</label>
                    <input
                      id="bc-title"
                      type="text"
                      className="input"
                      value={specialtyTitle}
                      onChange={(e) => setSpecialtyTitle(e.target.value)}
                      placeholder="e.g., Heirloom Konkani Cook"
                    />
                  </div>
                </div>

                <div className="two-col-fields">
                  <div className="field">
                    <label htmlFor="bc-city">City</label>
                    <select
                      id="bc-city"
                      className="select"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                    >
                      <option value="Bengaluru">Bengaluru</option>
                      <option value="Chennai">Chennai</option>
                      <option value="Mumbai">Mumbai</option>
                      <option value="Kolkata">Kolkata</option>
                      <option value="Pune">Pune</option>
                    </select>
                  </div>

                  <div className="field">
                    <label htmlFor="bc-hood">Neighbourhood</label>
                    <input
                      id="bc-hood"
                      type="text"
                      className="input"
                      value={neighborhood}
                      onChange={(e) => setNeighborhood(e.target.value)}
                      placeholder="e.g., Malleswaram"
                      required
                    />
                    {errors.neighborhood && (
                      <span className="field-error">{errors.neighborhood}</span>
                    )}
                  </div>
                </div>

                <div className="two-col-fields">
                  <div className="field">
                    <label htmlFor="bc-cuisine">Primary Cuisine</label>
                    <select
                      id="bc-cuisine"
                      className="select"
                      value={cuisine}
                      onChange={(e) => setCuisine(e.target.value)}
                    >
                      {CUISINES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="field">
                    <label htmlFor="bc-exp">Years of Cooking Experience</label>
                    <input
                      id="bc-exp"
                      type="number"
                      min="1"
                      max="60"
                      className="input"
                      value={experienceYears}
                      onChange={(e) => setExperienceYears(e.target.value)}
                    />
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="bc-bio">Your Culinary Story</label>
                  <textarea
                    id="bc-bio"
                    className="textarea"
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    placeholder="Who taught you to cook, and what signature dishes define your kitchen?"
                    required
                  />
                  {errors.bio && <span className="field-error">{errors.bio}</span>}
                </div>

                <div className="field">
                  <label htmlFor="bc-phil">Cooking Philosophy (Optional)</label>
                  <input
                    id="bc-phil"
                    type="text"
                    className="input"
                    value={philosophy}
                    onChange={(e) => setPhilosophy(e.target.value)}
                    placeholder="e.g., Patience and stone-ground spices make every meal memorable."
                  />
                </div>

                <button type="submit" className="btn btn-gold btn-lg" style={{ width: '100%' }}>
                  Submit Kitchen Application
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
