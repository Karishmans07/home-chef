import { useState } from 'react';

const FALLBACK_SVG = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400">
    <rect width="600" height="400" fill="#E9DFCF"/>
    <circle cx="300" cy="200" r="110" fill="none" stroke="#C5A46D" stroke-width="2" stroke-dasharray="6 6"/>
    <circle cx="300" cy="200" r="82" fill="#26372B" opacity="0.1"/>
    <text x="300" y="196" text-anchor="middle" font-family="Georgia, serif" font-size="22" fill="#26372B">HOME CHEF</text>
    <text x="300" y="222" text-anchor="middle" font-family="sans-serif" font-size="12" letter-spacing="3" fill="#8C4938">ARTISAN KITCHEN</text>
  </svg>`
)}`;

export default function SmartImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fetchPriority,
  ...rest
}) {
  const [failed, setFailed] = useState(false);

  return (
    <img
      src={failed || !src ? FALLBACK_SVG : src}
      alt={alt}
      className={className}
      loading={loading}
      fetchPriority={fetchPriority}
      onError={() => setFailed(true)}
      {...rest}
    />
  );
}
