import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function NotFoundPage() {
  useDocumentTitle('Page Not Found');
  return (
    <div className="surface-ivory section">
      <div className="container-narrow empty-state card">
        <span className="eyebrow">404</span>
        <h1>This Kitchen Table Could Not Be Found</h1>
        <p>The page you requested may have moved. Let us guide you back to our curated menu.</p>
        <div className="empty-cart-actions">
          <Link to="/" className="btn btn-primary">
            Return Home
          </Link>
          <Link to="/explore" className="btn btn-outline">
            Explore Homemade Food
          </Link>
        </div>
      </div>
    </div>
  );
}
