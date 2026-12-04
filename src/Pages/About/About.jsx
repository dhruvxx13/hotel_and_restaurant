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

      <section id="about" className="section">
        <div className="wrap intro">
          <div className="intro-media">
            <img src={images.hotel} alt="Elite Escape courtyard surrounded by greenery" />
            <div className="image-note">
              <strong>✳</strong>
              <span>{a.note}</span>
            </div>
          </div>

          <div>
            <div className="eyebrow">{a.tag}</div>
            <h2>
              {a.title}
              <br />
              <em>{a.titleEm}</em>
            </h2>
            <p className="body-copy">{a.p1}</p>
            <p className="body-copy">{a.p2}</p>

            <div className="feature-list">
              {a.features.map((feat) => (
                <span key={feat}>✳ {feat}</span>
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

            {!standalone && (
              <Link className="text-link" to="/about">
                {a.cta} <span>↗</span>
              </Link>
            )}
          </div>
        </div>
      </section>
    </>
  );
}