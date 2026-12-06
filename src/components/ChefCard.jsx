import { Link } from 'react-router-dom';
import { Award, MapPin, ArrowUpRight } from 'lucide-react';
import Rating from './Rating';
import SmartImage from './SmartImage';

export default function ChefCard({ chef }) {
  return (
    <article className="card card-hover chef-card">
      <div className="chef-card-media">
        <SmartImage src={chef.avatar} alt={chef.name} className="chef-card-avatar" />
        <div className="chef-card-overlay-badges">
          {chef.isChefOfTheWeek && (
            <span className="badge badge-gold">
              <Award size={12} aria-hidden="true" />
              Chef of the Week
            </span>
          )}
          <span
            className={`badge ${
              chef.availability === 'Available Today' ? 'badge-veg' : 'badge-warning'
            }`}
          >
            {chef.availability}
          </span>
        </div>
      </div>

      <div className="chef-card-body">
        <div className="chef-card-top">
          <span className="chef-card-location">
            <MapPin size={13} aria-hidden="true" />
            {chef.neighborhood}, {chef.city}
          </span>
          <Rating value={chef.rating} count={chef.reviewCount} />
        </div>

        <h3 className="chef-card-name">
          <Link to={`/chefs/${chef.id}`}>{chef.name}</Link>
        </h3>
        <p className="chef-card-title">{chef.title}</p>
        <p className="chef-card-bio">{chef.bio}</p>

        <div className="chef-card-cuisines">
          {chef.cuisineSpecialty.slice(0, 3).map((item) => (
            <span key={item} className="tag-chip">
              {item}
            </span>
          ))}
        </div>

        <div className="chef-card-footer">
          <span className="chef-card-exp">{chef.experienceYears} yrs heritage</span>
          <Link to={`/chefs/${chef.id}`} className="btn btn-outline btn-sm">
            View Chef Profile
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
