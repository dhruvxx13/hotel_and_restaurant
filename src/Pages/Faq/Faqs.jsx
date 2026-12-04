import React, { useState } from 'react';
import PageHero from '../../Components/PageHero/PageHero';
import { images } from '../Data/siteData';
import './Faqs.css';

export default function Faqs({ t, standalone = false }) {
  const [openIndex, setOpenIndex] = useState(0);
  const f = t.faqs;

  return (
    <>
      {standalone && (
        <PageHero
          tag={f.tag}
          title={f.title}
          subtitle={f.subtitle}
          image={images.lounge}
        />
      )}

      <section id="faqs" className="section offerings">
        <div className="wrap faq-layout">
          <div>
            <div className="eyebrow">{f.tag}</div>
            <h2>{f.title}</h2>
            <p className="body-copy">{f.subtitle}</p>
          </div>

          <div className="faq-list">
            {f.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div className={`faq-item ${isOpen ? 'open' : ''}`} key={item.q}>
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    <span className="faq-icon">{isOpen ? '−' : '+'}</span>
                  </button>
                  {isOpen && <p className="faq-answer">{item.a}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}