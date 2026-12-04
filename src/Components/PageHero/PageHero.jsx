import React from 'react';
import './PageHero.css';

export default function PageHero({ tag, title, subtitle, image }) {
  return (
    <section
      className="page-hero"
      style={{ backgroundImage: `url('${image}')` }}
    >
      <div className="wrap">
        <div className="eyebrow">{tag}</div>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
    </section>
  );
}
