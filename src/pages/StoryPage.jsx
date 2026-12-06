import { Link } from 'react-router-dom';
import { Award, HeartHandshake, Leaf, ShieldCheck, ArrowRight } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import SmartImage from '../components/SmartImage';

export default function StoryPage() {
  useDocumentTitle('Our Story', 'The heritage and culinary philosophy behind HOME CHEF.');

  return (
    <div className="story-page surface-ivory">
      <section className="page-banner surface-forest">
        <div className="container">
          <span className="eyebrow">Brand Manifesto</span>
          <h1 className="page-banner-title">Not Just Food. A Story Made at Home.</h1>
          <p className="page-banner-sub">
            HOME CHEF was born from a simple conviction: the finest meals in India are never found
            in commercial commissaries—they are simmering in quiet family kitchens.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container story-split">
          <div className="story-copy">
            <span className="eyebrow">Why We Exist</span>
            <h2 className="section-title">Restoring Dignity &amp; Craft to Everyday Dining</h2>
            <p>
              Across India, gifted home cooks carry recipes passed down through grandmothers’
              handwritten notebooks—slow-fermented appams, sun-dried vadagams, stone-ground
              masalas, and 18-hour winter dals. Yet modern convenience often forces busy households
              to choose between industrial cloud kitchens and impersonal delivery menus.
            </p>
            <p>
              HOME CHEF bridges that divide as an intimate luxury marketplace. We partner directly
              with vetted home cooks, honour their batch sizes, and celebrate their names beside
              every dish they create.
            </p>

            <div className="story-actions">
              <Link to="/chefs" className="btn btn-primary btn-lg">
                Meet Our Home Chefs <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link to="/become-a-chef" className="btn btn-outline btn-lg">
                Apply as a Partner Kitchen
              </Link>
            </div>
          </div>

          <div className="story-media card">
            <SmartImage
              src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1000&q=80"
              alt="Sunlit home kitchen table with spices and handmade cookware"
            />
          </div>
        </div>
      </section>

      <section className="section surface-beige">
        <div className="container">
          <div className="section-header">
            <div className="section-header-copy">
              <span className="eyebrow">Our Four Pillars</span>
              <h2 className="section-title">The Atelier Standard</h2>
            </div>
          </div>

          <div className="grid-4">
            <article className="card pillar-card">
              <div className="pillar-icon">
                <ShieldCheck size={24} aria-hidden="true" />
              </div>
              <h3>Sanitation First</h3>
              <p>Every kitchen passes hygiene walkthroughs and FSSAI guidance checks.</p>
            </article>
            <article className="card pillar-card">
              <div className="pillar-icon">
                <Leaf size={24} aria-hidden="true" />
              </div>
              <h3>Clean Provenance</h3>
              <p>Cold-pressed oils, heirloom grains, and zero artificial taste enhancers.</p>
            </article>
            <article className="card pillar-card">
              <div className="pillar-icon">
                <Award size={24} aria-hidden="true" />
              </div>
              <h3>Named Authorship</h3>
              <p>Every dish carries the chef’s name, story, and family culinary lineage.</p>
            </article>
            <article className="card pillar-card">
              <div className="pillar-icon">
                <HeartHandshake size={24} aria-hidden="true" />
              </div>
              <h3>Fair Earnings</h3>
              <p>Home chefs set their own prices, prep windows, and daily batch limits.</p>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
