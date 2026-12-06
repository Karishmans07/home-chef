import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../data/faqs';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function FaqPage() {
  useDocumentTitle('Frequently Asked Questions', 'Answers on freshness, kitchen hygiene, and ordering.');
  const [openId, setOpenId] = useState(FAQS[0].id);

  return (
    <div className="faq-page surface-ivory">
      <section className="page-banner surface-forest">
        <div className="container">
          <span className="eyebrow">Dining Guide</span>
          <h1 className="page-banner-title">Frequently Asked Questions</h1>
          <p className="page-banner-sub">
            Everything you need to know about our home kitchens, hygiene standards, pre-orders,
            and demo experience.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-narrow">
          <div className="faq-list">
            {FAQS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <article key={item.id} className={`card faq-item ${isOpen ? 'is-open' : ''}`}>
                  <h2>
                    <button
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      onClick={() => setOpenId(isOpen ? '' : item.id)}
                    >
                      <span>
                        <small className="faq-cat">{item.category}</small>
                        <strong>{item.question}</strong>
                      </span>
                      <ChevronDown
                        size={20}
                        className={`faq-chevron ${isOpen ? 'is-rotated' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                  </h2>
                  {isOpen && (
                    <div id={`faq-panel-${item.id}`} className="faq-panel">
                      <p>{item.answer}</p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          <div className="faq-cta card surface-beige">
            <h3>Still have a question?</h3>
            <p>Our concierge desk would love to help you plan your meal or chef onboarding.</p>
            <Link to="/contact" className="btn btn-primary">
              Contact Concierge
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
