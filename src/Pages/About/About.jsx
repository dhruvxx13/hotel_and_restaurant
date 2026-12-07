
import React from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../../Components/PageHero/PageHero';
import { images } from '../Data/siteData';
import './About.css';

export default function About({ t, standalone = true }) {
  const a = t?.about || {};

  const features = a.features || [];
  const stats = a.stats || [];

  return (
    <>
      {standalone && (
        <PageHero
          tag={a.tag || 'About Us'}
          title={a.title || 'Welcome to Elite Escape'}
          subtitle={
            a.p1 || 'Experience comfort, hospitality and memorable moments.'
          }
          image={images.hotel}
        />
      )}

      <section id="about" className="section bg-heritage-pattern about-section">
        <div className="wrap">

          <div className="intro">

            {/* About Image */}
            <div className="intro-media">
              <div className="about-image-frame">
                <img
                  src={images.hotel}
                  alt="Elite Escape Hotel and Restaurant"
                  loading="lazy"
                />
              </div>

              <div className="image-note">
                <strong>10+</strong>
                <span>{a.note || 'Years of Hospitality'}</span>
              </div>

              <div className="about-image-decoration" />
            </div>

            {/* About Content */}
            <div className="section-heading-left about-content">

              <span className="eyebrow">
                {a.tag || 'About Elite Escape'}
              </span>

              <h2>
                {a.title || 'Discover Our Hospitality'}{' '}
                <em>{a.titleEm || 'Experience'}</em>
              </h2>

              <div className="title-bar left" />

              <p className="body-copy">
                {a.p1 || 'Welcome to Elite Escape Hotel & Restaurant, where comfort meets warm hospitality.'}
              </p>

              <p className="body-copy">
                {a.p2 || 'We focus on creating a relaxing and memorable experience for every guest.'}
              </p>

              {features.length > 0 && (
                <div className="about-features">
                  {features.map((feat, index) => (
                    <span key={`${feat}-${index}`}>
                      <span className="about-feature-icon">✦</span>
                      {feat}
                    </span>
                  ))}
                </div>
              )}

              {stats.length > 0 && (
                <div className="about-stats">
                  {stats.map((stat, index) => (
                    <div className="stat-box" key={stat.label || index}>
                      <strong>{stat.value}</strong>
                      <span>{stat.label}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="about-action">
                <Link className="btn btn-amber" to="/rooms">
                  {a.cta || 'Explore Our Rooms'} →
                </Link>
              </div>

            </div>
          </div>
        </div>
      </section>
    </>
  );
}
