import React from 'react';
import PageHero from '../../Components/PageHero/PageHero';
import { images } from '../Data/siteData';
import './Facilities.css';

export default function Facilities({ t, standalone = true }) {
  const f = t.facility;
  return (
    <>
      {standalone && (
        <PageHero
          tag={f.tag}
          title={f.title}
          subtitle={f.subtitle}
          image={images.pool}
        />
      )}

      <section id="facilities" className="section">
        <div className="wrap">
          <div className="section-heading">
            <div>
              <div className="eyebrow">{f.tag}</div>
              <h2>{f.title}</h2>
            </div>
            <p className="body-copy">{f.subtitle}</p>
          </div>

          <div className="facility-grid">
            {f.items.map((item) => (
              <article className="facility-card" key={item.num}>
                <div className="facility-top">
                  <span className="card-num">{item.num}</span>
                  <span className="facility-hours">{item.hours}</span>
                </div>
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