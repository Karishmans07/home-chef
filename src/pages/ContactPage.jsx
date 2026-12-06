import { useState } from 'react';
import { Mail, MapPin, Phone, Send, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { isValidEmail } from '../utils/validators';

export default function ContactPage() {
  useDocumentTitle('Contact Us', 'Reach the HOME CHEF concierge team or subscribe to our dispatch.');
  const { showToast, subscribeNewsletter } = useApp();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Order & Tasting Concierge');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const [newsEmail, setNewsEmail] = useState('');
  const [newsError, setNewsError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (name.trim().length < 2) next.name = 'Please enter your name.';
    if (!isValidEmail(email)) next.email = 'Please enter a valid email address.';
    if (message.trim().length < 12) next.message = 'Please share a brief message (min 12 chars).';

    if (Object.keys(next).length) {
      setErrors(next);
      return;
    }

    setErrors({});
    setSubmitted(true);
    showToast({
      title: 'Message Received (Demo)',
      message: 'Our concierge will follow up via email.',
    });
    setName('');
    setEmail('');
    setMessage('');
  };

  const handleNews = (e) => {
    e.preventDefault();
    if (!isValidEmail(newsEmail)) {
      setNewsError('Please enter a valid email address.');
      return;
    }
    setNewsError('');
    subscribeNewsletter(newsEmail);
    setNewsEmail('');
  };

  return (
    <div className="contact-page surface-ivory">
      <section className="page-banner surface-forest">
        <div className="container">
          <span className="eyebrow">Concierge Desk</span>
          <h1 className="page-banner-title">Contact HOME CHEF</h1>
          <p className="page-banner-sub">
            Questions about private family feasts, kitchen onboarding, or dietary preferences? Write
            to our culinary concierge.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">
          <div className="contact-info-col">
            <div className="card contact-info-card">
              <span className="eyebrow">Reach Us</span>
              <h2>Dining &amp; Kitchen Concierge</h2>
              <p>
                Available Monday to Sunday, 8:00 AM – 9:30 PM IST for tasting inquiries and
                onboarding support.
              </p>

              <ul className="contact-details-list">
                <li>
                  <MapPin size={18} aria-hidden="true" />
                  <div>
                    <strong>Atelier Office (Demo)</strong>
                    <span>28, Lavelle Road, Shanthala Nagar, Bengaluru 560001</span>
                  </div>
                </li>
                <li>
                  <Phone size={18} aria-hidden="true" />
                  <div>
                    <strong>Concierge Line</strong>
                    <span>+91 80 4123 9800</span>
                  </div>
                </li>
                <li>
                  <Mail size={18} aria-hidden="true" />
                  <div>
                    <strong>Email</strong>
                    <span>concierge@homechef.demo</span>
                  </div>
                </li>
              </ul>
            </div>

            <div className="card contact-newsletter-card surface-beige">
              <h3>The Sunday Table Newsletter</h3>
              <p>Weekly seasonal dispatches, chef profiles, and festive pre-order alerts.</p>
              <form onSubmit={handleNews} noValidate>
                <div className="field">
                  <label htmlFor="contact-news-email">Email Address</label>
                  <input
                    id="contact-news-email"
                    type="email"
                    className="input"
                    value={newsEmail}
                    onChange={(e) => setNewsEmail(e.target.value)}
                    placeholder="you@domain.com"
                  />
                  {newsError && <span className="field-error">{newsError}</span>}
                </div>
                <button type="submit" className="btn btn-primary btn-sm">
                  Subscribe to Dispatch
                </button>
              </form>
            </div>
          </div>

          <div className="card contact-form-card">
            <h2>Send a Note</h2>
            {submitted && (
              <div className="inline-success-banner" role="status">
                <CheckCircle2 size={18} aria-hidden="true" style={{ display: 'inline', marginRight: 6 }} />
                Thank you! Your inquiry has been logged locally in this frontend demo.
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="field">
                <label htmlFor="c-name">Your Name</label>
                <input
                  id="c-name"
                  type="text"
                  className="input"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  required
                />
                {errors.name && <span className="field-error">{errors.name}</span>}
              </div>

              <div className="field">
                <label htmlFor="c-email">Email Address</label>
                <input
                  id="c-email"
                  type="email"
                  className="input"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  required
                />
                {errors.email && <span className="field-error">{errors.email}</span>}
              </div>

              <div className="field">
                <label htmlFor="c-topic">Topic</label>
                <select
                  id="c-topic"
                  className="select"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                >
                  <option>Order &amp; Tasting Concierge</option>
                  <option>Private Family Gatherings</option>
                  <option>Become a Home Chef</option>
                  <option>Press &amp; Editorial</option>
                </select>
              </div>

              <div className="field">
                <label htmlFor="c-msg">Message</label>
                <textarea
                  id="c-msg"
                  className="textarea"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us how we can make your table memorable..."
                  aria-invalid={Boolean(errors.message)}
                  required
                />
                {errors.message && <span className="field-error">{errors.message}</span>}
              </div>

              <button type="submit" className="btn btn-primary btn-lg">
                <Send size={16} aria-hidden="true" />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
