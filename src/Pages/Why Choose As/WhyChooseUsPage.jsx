
import React from 'react';
import PageHero from '../../Components/PageHero/PageHero';
import { images } from '../Data/siteData';
import './WhyChooseUsPage.css';

export default function WhyChooseUs({ t, standalone = false }) {
  const w = t?.whyChooseUs || {};
  const items = w.items || [];

  return (
    <>
      {standalone && (
        <PageHero
          tag={w.tag || 'Why Choose Us'}
          title={w.title || 'The Elite Escape Experience'}
          subtitle={
            w.subtitle ||
            'Discover the difference of comfort, care and warm hospitality.'
          }
          image={images.lounge}
        />
      )}

      <section
        id="why-choose-us"
        className="section offerings why-section"
      >
        <div className="wrap">

          <div className="section-heading why-heading">
            <div className="why-heading-content">
              <span className="eyebrow">
                {w.tag || 'Why Choose Us'}
              </span>

              <h2>
                {w.title || 'Why Stay With Us?'}
              </h2>

              <div className="title-bar left" />
            </div>

            <p className="body-copy">
              {w.subtitle ||
                'We bring together comfort, quality and thoughtful hospitality to make every visit special.'}
            </p>
          </div>

          <div className="why-grid">
            {items.map((item, index) => (
              <article
                className="why-card"
                key={item.num || index}
              >
                <div className="why-card-top">
                  <span className="card-num">
                    {item.num || String(index + 1).padStart(2, '0')}
                  </span>

                  <span className="why-card-icon" aria-hidden="true">
                    {['✦', '◇', '✧', '◆', '★', '❖', '✥', '✺'][index % 8]}
                  </span>
                </div>

                <h3>{item.title}</h3>

                <p>{item.desc}</p>

                <span className="why-card-line" />
              </article>
            ))}
          </div>

          {items.length === 0 && (
            <p className="why-empty">
              Information will be available soon.
            </p>
          )}

        </div>
      </section>
    </>
  );
}
