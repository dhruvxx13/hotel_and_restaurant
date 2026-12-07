
import React from 'react';
import PageHero from '../../Components/PageHero/PageHero';
import { images } from '../Data/siteData';
import './Facilities.css';

export default function Facilities({ t, standalone = true }) {
  const f = t?.facility || {};
  const items = f.items || [];

  return (
    <>
      {standalone && (
        <PageHero
          tag={f.tag || 'Our Facilities'}
          title={f.title || 'Facilities & Services'}
          subtitle={
            f.subtitle ||
            'Everything you need for a comfortable and memorable stay.'
          }
          image={images.pool}
        />
      )}

      <section id="facilities" className="section bg-heritage-pattern facilities-section">
        <div className="wrap">

          <div className="section-header-center facilities-heading">
            <span className="eyebrow">
              {f.tag || 'Our Facilities'}
            </span>

            <h2>
              {f.title || 'Facilities & Services'}
            </h2>

            <div className="title-bar" />

            <p>
              {f.subtitle ||
                'Enjoy thoughtful amenities and warm hospitality throughout your stay.'}
            </p>
          </div>

          <div className="facility-grid">
            {items.map((item, index) => (
              <article className="facility-card" key={item.num || index}>

                <div className="facility-top">
                  <span className="facility-num">
                    {item.num || String(index + 1).padStart(2, '0')}
                  </span>

                  {item.hours && (
                    <span className="facility-hours">
                      {item.hours}
                    </span>
                  )}
                </div>

                <div className="facility-icon" aria-hidden="true">
                  {[
                    '✦',
                    '♨',
                    '✧',
                    '◆',
                    '◇',
                    '★',
                    '✺',
                    '❖',
                    '✥'
                  ][index % 9]}
                </div>

                <h3>{item.title}</h3>

                <p>{item.desc}</p>

                <span className="facility-bottom-line" />
              </article>
            ))}
          </div>

          {items.length === 0 && (
            <p className="facility-empty">
              Facility information will be available soon.
            </p>
          )}

        </div>
      </section>
    </>
  );
}
