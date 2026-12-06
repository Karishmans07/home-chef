import { Star } from 'lucide-react';

export default function Rating({ value = 4.8, count, size = 15, showCount = true }) {
  const formatted = Number(value || 0).toFixed(1);
  return (
    <span
      className="rating-pill"
      aria-label={`Rated ${formatted} out of 5${count ? ` from ${count} reviews` : ''}`}
    >
      <Star size={size} fill="#C5A46D" color="#C5A46D" aria-hidden="true" />
      <span className="rating-value">{formatted}</span>
      {showCount && typeof count === 'number' && (
        <span className="rating-count">({count})</span>
      )}
    </span>
  );
}
