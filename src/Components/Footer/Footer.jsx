
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BrandMark } from '../Header/Header';
import { images } from '../../Pages/Data/siteData';
import './Footer.css';

export default function Footer({ t }) {
  const location = useLocation();

  // BOOKING CTA ONLY ON HOME PAGE
  const isHomePage =
    location.pathname.replace(/\/+$/, '') === '';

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

      {/* BOOKING CTA - ONLY HOME PAGE */}
      {isHomePage && (
        <section className="footer-cta">
          <div className="wrap footer-cta-inner">

            <div>
              <span className="footer-eyebrow">
                WELCOME TO ELITE ESCAPE
              </span>

              <h2>
                Experience Luxury, Comfort &amp; Hospitality
              </h2>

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
      )}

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

              {/* FACEBOOK */}
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="social-circle fb"
                aria-label="Facebook"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="19"
                  height="19"
                  fill="currentColor"
                >
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                </svg>
              </a>

              {/* INSTAGRAM */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="social-circle ig"
                aria-label="Instagram"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="19"
                  height="19"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle
                    cx="17.5"
                    cy="6.5"
                    r="1"
                    fill="currentColor"
                  />
                </svg>
              </a>

              {/* WHATSAPP */}
              <a
                href="https://wa.me/918320280558"
                target="_blank"
                rel="noopener noreferrer"
                className="social-circle wa"
                aria-label="WhatsApp"
                title="Chat with us on WhatsApp"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="22"
                  height="22"
                  fill="currentColor"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M20.52 3.48A11.78 11.78 0 0 0 12.08 0C5.53 0 .2 5.33.2 11.88c0 2.09.55 4.13 1.59 5.93L.1 24l6.34-1.66a11.9 11.9 0 0 0 5.64 1.43h.01c6.55 0 11.88-5.33 11.88-11.88 0-3.17-1.24-6.15-3.45-8.41ZM12.09 21.75h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.86 9.86 0 0 1-1.52-5.23c0-5.48 4.46-9.94 9.94-9.94 2.66 0 5.16 1.04 7.04 2.92a9.88 9.88 0 0 1 2.9 7.03c0 5.48-4.46 9.86-9.95 9.86Zm5.45-7.42c-.3-.15-1.77-.87-2.05-.97-.28-.1-.48-.15-.68.15-.2.3-.78.97-.96 1.17-.18.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.8-1.49-1.77-1.66-2.07-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.53.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.68-1.63-.93-2.23-.24-.58-.49-.5-.68-.51h-.58c-.2 0-.53.08-.8.38-.28.3-1.05 1.02-1.05 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.2 5.09 4.49.71.3 1.27.49 1.7.62.71.22 1.36.19 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.18-1.42-.08-.13-.28-.2-.58-.35Z" />
                </svg>
              </a>

              {/* YOUTUBE */}
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="social-circle yt"
                aria-label="YouTube"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="19"
                  height="19"
                  fill="currentColor"
                >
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

              {/* ADDRESS */}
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

              {/* PHONE NUMBERS */}
              <li>
                <span className="contact-icon-badge">☎</span>

                <div className="footer-phone-numbers">

                  <a href="tel:+918320280558">
                    +91 83202 80558
                  </a>

                  <a href="tel:+919016779384">
                    +91 90167 79384
                  </a>

                </div>
              </li>

              {/* EMAIL */}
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
