import React from 'react';
import './PageHero.css';

export default function PageHero({ tag, title, subtitle, image }) {
  return (
    <section
      className="page-hero"
      style={{ backgroundImage: `url('${image}')` }}
    >
      <div className="page-hero-overlay" />
      <div className="wrap page-hero-inner">
        {tag && <span className="eyebrow">{tag}</span>}
        <h1>{title}</h1>
        <div className="title-bar" />
        {subtitle && <p>{subtitle}</p>}
      </div>
    </section>
  );
}
