import React from 'react';
import PageHero from '../../Components/PageHero/PageHero';
import { images } from '../Data/siteData';
import './Testimonial.css';

export default function Testimonial({ t, standalone = false }) {
  const tm = t.testimonial;
  return (
    <>
      {standalone && (
        <PageHero
          tag={tm.tag}
          title={tm.title}
          subtitle={tm.subtitle}
          image={images.hotel}
        />
      )}

      <section id="testimonials" className="section">
        <div className="wrap">
          <div className="section-heading">
            <div>
              <div className="eyebrow">{tm.tag}</div>
              <h2>{tm.title}</h2>
            </div>
            <p className="body-copy">{tm.subtitle}</p>
          </div>

          <div className="cards">
            {tm.items.map((item) => (
              <article className="testimonial-card" key={item.author}>
                <span className="testimonial-rating">{item.rating}</span>
                <blockquote>{item.quote}</blockquote>
                <div className="testimonial-author">
                  <strong>{item.author}</strong>
                  <span>{item.origin}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="quote">
        <div className="eyebrow">ELITE ESCAPE</div>
        <h2>{tm.quote}</h2>
        <p>{tm.quoteSub}</p>
      </section>
    </>
  );
}