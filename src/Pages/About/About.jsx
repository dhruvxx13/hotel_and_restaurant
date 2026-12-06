import React from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../../Components/PageHero/PageHero';
import { images } from '../Data/siteData';
import './About.css';

export default function About({ t, standalone = true }) {
  const a = t.about;
  return (
    <>
      {standalone && (
        <PageHero
          tag={a.tag}
          title={a.title}
          subtitle={a.p1}
          image={images.hotel}
        />
      )}

      <section id="about" className="section bg-heritage-pattern">
        <div className="wrap intro">
          <div className="intro-media">
            <img src={images.hotel} alt="Elite Escape heritage courtyard" />
            <div className="image-note">
              <strong>10+</strong>
              <span>{a.note}</span>
            </div>
          </div>

          <div className="section-heading-left">
            <span className="eyebrow">{a.tag}</span>
            <h2>
              {a.title} <em>{a.titleEm}</em>
            </h2>
            <div className="title-bar left" />
            <p className="body-copy">{a.p1}</p>
            <p className="body-copy">{a.p2}</p>

            <div className="about-features">
              {a.features.map((feat) => (
                <span key={feat}>✦ {feat}</span>
              ))}
            </div>

            <div className="about-stats">
              {a.stats.map((stat) => (
                <div className="stat-box" key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 28 }}>
              <Link className="btn btn-amber" to="/rooms">
                {a.cta} →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
