
import React from 'react';
import { Link } from 'react-router-dom';
import { BrandMark } from '../Header/Header';
import { images } from '../../Pages/Data/siteData';
import './Footer.css';

export default function Footer({ t }) {
  const email = t?.footer?.email || 'info@eliteescape.com';

  const address =
    'City Centre2, Mandvi Highway, Mandvi, Gujarat 370465';

  const mapUrl =
    'https://www.google.com/maps/search/?api=1&query=City+Centre2%2C+Mandvi+Highway%2C+Mandvi%2C+Gujarat+370465';

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Our Rooms', path: '/rooms' },
    { name: 'Facilities', path: '/facilities' },
    { name: 'Restaurant Menu', path: '/menu' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Why Choose Us', path: '/why-choose-us' },
    { name: 'FAQs', path: '/faq' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <footer
      className="footer"
      style={{ backgroundImage: `url('${images.footerBg}')` }}
    >
      <div className="footer-overlay"></div>

      {/* BOOKING CTA */}
      <section className="footer-cta">
        <div className="wrap footer-cta-inner">
          <div>
            <span className="footer-eyebrow">
              WELCOME TO ELITE ESCAPE
            </span>

            <h2>Experience Luxury, Comfort &amp; Hospitality</h2>

            <p>
              Make your stay memorable with comfort, elegant rooms
              and exceptional hospitality.
            </p>
          </div>

          <Link to="/booking" className="footer-booking-btn">
            BOOK YOUR STAY <span>→</span>
          </Link>
        </div>
      </section>

      {/* MAIN FOOTER */}
      <div className="wrap footer-inner">
        <div className="footer-grid">

          {/* BRAND */}
          <div className="footer-brand-col">
            <Link className="footer-brand-link" to="/">
              <BrandMark inverse />
            </Link>

            <p className="footer-description">
              Experience timeless luxury and warm hospitality at
              Elite Escape. Discover elegant rooms, exceptional
              dining and unforgettable moments in Mandvi, Kutch,
              Gujarat.
            </p>

            {/* SOCIAL ICONS */}
            <div className="footer-socials">

              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="social-circle fb"
                aria-label="Facebook"
              >
                <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor">
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                </svg>
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="social-circle ig"
                aria-label="Instagram"
              >
                <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                </svg>
              </a>

              <a
                href="https://wa.me/918490991577"
                target="_blank"
                rel="noreferrer"
                className="social-circle wa"
                aria-label="WhatsApp"
              >
                <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
              </a>

              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="social-circle yt"
                aria-label="YouTube"
              >
                <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33zM9.75 15.02V8.48l5.75 3.27-5.75 3.27z" />
                </svg>
              </a>

            </div>
          </div>

          {/* QUICK LINKS */}
          <div className="footer-links-col">
            <h4>Quick Links</h4>

            <div className="footer-links-grid">
              {quickLinks.map((item) => (
                <Link key={item.path} to={item.path}>
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          {/* CONTACT */}
          <div className="footer-contact-col">
            <h4>Contact Us</h4>

            <ul className="footer-contact-list">

              <li>
                <span className="contact-icon-badge">⌖</span>

                <a
                  className="footer-contact-link"
                  href={mapUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  {address}
                </a>
              </li>

              <li>
                <span className="contact-icon-badge">☎</span>

                <div className="footer-phone-numbers">
                  <a href="tel:+918490991577">
                    +91 84909 91577
                  </a>

                  <a href="tel:+917359973699">
                    +91 73599 73699
                  </a>
                </div>
              </li>

              <li>
                <span className="contact-icon-badge">✉</span>

                <a
                  className="footer-contact-link"
                  href={`mailto:${email}`}
                >
                  {email}
                </a>
              </li>

            </ul>
          </div>

        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Elite Escape Hotel &amp; Restaurant. |
          <Link to="/terms"> T&amp;C </Link>
          | All rights reserved. |
          Developed 🫶 by <strong>My Team</strong>
        </p>
      </div>

    </footer>
  );
}
