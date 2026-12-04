import React from 'react';
import { Link } from 'react-router-dom';
import { BrandMark } from '../Header/Header';
import './Footer.css';

export default function Footer({ t }) {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Link className="brand" to="/">
              <BrandMark />
            </Link>
            <p>{t.footer.text}</p>
          </div>

          <div>
            <h4>{t.footer.exploreLabel}</h4>
            <Link to="/">{t.nav.home}</Link>
            <Link to="/about">{t.nav.about}</Link>
            <Link to="/rooms">{t.nav.rooms}</Link>
            <Link to="/menu">{t.nav.menu}</Link>
          </div>

          <div>
            <h4>{t.footer.modulesLabel}</h4>
            <Link to="/facilities">{t.footer.links.facilities}</Link>
            <Link to="/gallary">{t.nav.gallery}</Link>
            <Link to="/testimonials">{t.footer.links.testimonials}</Link>
            <Link to="/faq">{t.footer.links.faqs}</Link>
          </div>

          <div>
            <h4>{t.footer.connect}</h4>
            <p>
              {t.footer.address}
              <br />
              {t.footer.phone}
              <br />
              reservations@eliteescape.in
            </p>
            <Link to="/contact">{t.nav.contact} ↗</Link>
          </div>
        </div>

        <div className="footer-bottom">
          <span>{t.footer.rights}</span>
          <span>{t.footer.tag}</span>
        </div>
      </div>
    </footer>
  );
}