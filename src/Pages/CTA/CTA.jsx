import React from 'react';
import { Link } from 'react-router-dom';
import './CTA.css';

export default function Cta({ t }) {
  const c = t.cta;
  return (
    <section id="cta" className="cta-banner">
      <div className="wrap cta-inner">
        <div>
          <div className="eyebrow">{c.tag}</div>
          <h2>{c.title}</h2>
          <p>{c.subtitle}</p>
        </div>
        <div className="cta-actions">
          <Link className="btn light" to="/rooms">
            {c.primaryBtn} <span>↗</span>
          </Link>
          <Link className="btn outline" to="/menu#table-reservation">
            {c.secondaryBtn} <span>↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}