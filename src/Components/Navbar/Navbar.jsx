import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from "lucide-react";

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/why-choose-us', label: 'Why Choose Us' },
  { to: '/facilities', label: 'Facilities' },
  { to: '/menu', label: 'Menu' },
  { to: '/rooms', label: 'Rooms' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/faqs', label: 'FAQs' },
  { to: '/contact', label: 'Contact Us' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <style>{`
        .un-header {
          position: sticky;
          top: 0;
          z-index: 1000;
          background-color: #fcf8f2;
          border-bottom: 1px solid #ede2d2;
          width: 100%;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        .un-header-inner {
          max-width: 1380px;
          margin: 0 auto;
          padding: 12px 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .un-brand {
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
          flex-shrink: 0;
        }
        .un-brand-logo {
          width: 54px;
          height: 54px;
          border-radius: 50%;
          object-fit: cover;
          mix-blend-mode: multiply;
        }
        .un-brand-text {
          display: flex;
          flex-direction: column;
        }
        .un-brand-name {
          font-family: Georgia, 'Times New Roman', serif;
          font-size: 20px;
          font-weight: 700;
          color: #24170e;
          letter-spacing: 0.5px;
          text-transform: uppercase;
          line-height: 1.1;
        }
        .un-brand-sub {
          font-size: 10px;
          font-weight: 700;
          color: #9e1b1b;
          letter-spacing: 2px;
          text-transform: uppercase;
          margin-top: 3px;
        }
        .un-nav {
          display: flex;
          align-items: center;
          gap: 20px;
        }
        .un-nav-link {
          text-decoration: none;
          color: #2b1d12;
          font-size: 14px;
          font-weight: 500;
          padding: 6px 0;
          position: relative;
          white-space: nowrap;
        }
        .un-nav-link:hover,
        .un-nav-link.active {
          color: #9a5b13;
          font-weight: 600;
        }
        .un-nav-link.active::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 2.5px;
          background: linear-gradient(90deg, #b8741a, #9e1b1b);
          border-radius: 2px;
        }
        .un-header-actions {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-shrink: 0;
        }
        .un-tasting-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 8px 14px;
          border: 1px solid #c99b52;
          border-radius: 999px;
          background-color: #fbf5eb;
          color: #2b1d12;
          font-size: 13px;
          font-weight: 600;
          text-decoration: none;
          white-space: nowrap;
        }
        .un-tasting-count {
          background-color: #9e1b1b;
          color: #ffffff;
          font-size: 11px;
          font-weight: 700;
          padding: 2px 6px;
          border-radius: 999px;
        }
        .un-book-btn {
          background-color: #24170e;
          color: #ffffff;
          border: 1.5px solid #c99b52;
          padding: 10px 24px;
          border-radius: 999px;
          font-size: 14px;
          font-weight: 600;
          text-decoration: none;
          white-space: nowrap;
        }
        .un-book-btn:hover {
          background-color: #3a2618;
        }
        .un-mobile-btn {
          display: none;
          background: none;
          border: 1px solid #c99b52;
          border-radius: 6px;
          padding: 6px;
          color: #24170e;
          cursor: pointer;
        }
        .un-mobile-drawer {
          display: flex;
          flex-direction: column;
          background-color: #fcf8f2;
          padding: 16px 24px;
          border-top: 1px solid #ede2d2;
          gap: 12px;
        }
        .un-mobile-drawer a {
          text-decoration: none;
          color: #2b1d12;
          font-size: 15px;
          font-weight: 500;
        }
        @media (max-width: 1150px) {
          .un-nav { display: none; }
          .un-mobile-btn { display: inline-flex; }
        }
      `}</style>

      <header className="un-header">
        <div className="un-header-inner">
          <Link to="/" className="un-brand" onClick={() => window.scrollTo(0, 0)}>
            <img
              src="/logo.png"
              alt="Elite Escape"
              className="un-brand-logo"
            />
            <div className="un-brand-text">
              <span className="un-brand-name">Elite Escape</span>
              <span className="un-brand-sub">Hotel &amp; Restaurant</span>
            </div>
          </Link>

          <nav className="un-nav">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => window.scrollTo(0, 0)}
                className={({ isActive }) =>
                  `un-nav-link ${isActive ? 'active' : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="un-header-actions">
            <Link to="/menu" className="un-tasting-btn" onClick={() => window.scrollTo(0, 0)}>
              🍴 Tasting List <span className="un-tasting-count">0</span>
            </Link>
            <Link to="/contact" className="un-book-btn" onClick={() => window.scrollTo(0, 0)}>
              Book Now
            </Link>
            <button
              className="un-mobile-btn"
              onClick={() => setOpen(!open)}
              aria-label="Toggle Menu"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {open && (
          <div className="un-mobile-drawer">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => {
                  setOpen(false);
                  window.scrollTo(0, 0);
                }}
                className={({ isActive }) => (isActive ? 'active' : '')}
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        )}
      </header>
    </>
  );
}