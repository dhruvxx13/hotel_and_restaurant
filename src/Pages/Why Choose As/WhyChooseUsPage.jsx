import React from 'react';
import PageHero from '../../Components/PageHero/PageHero';
import { images } from '../Data/siteData';
import './WhyChooseUsPage.css';

export default function WhyChooseUs({ t, standalone = false }) {
  const w = t.whyChooseUs;
  return (
    <>
      {standalone && (
        <PageHero
          tag={w.tag}
          title={w.title}
          subtitle={w.subtitle}
          image={images.lounge}
        />
      )}

      <section id="why-choose-us" className="section offerings">
        <div className="wrap">
          <div className="section-heading">
            <div>
              <div className="eyebrow">{w.tag}</div>
              <h2>{w.title}</h2>
            </div>
            <p className="body-copy">{w.subtitle}</p>
          </div>

          <div className="why-grid">
            {w.items.map((item) => (
              <article className="why-card" key={item.num}>
                <span className="card-num">{item.num} / ELITE ESCAPE</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}