import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import './Navbar.css';

export default function Navbar({ language, setLanguage, t }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    ['/', t.nav.home],
    ['/about', t.nav.about],
    ['/rooms', t.nav.rooms],
    ['/menu', t.nav.menu],
    ['/facilities', t.nav.facilities],
    ['/gallary', t.nav.gallery],
    ['/contact', t.nav.contact],
  ];

  return (
    <>
      <nav
        className="nav"
        aria-label={language === 'en' ? 'Main navigation' : 'मुख्य नेविगेशन'}
      >
        {links.map(([to, label]) => (
          <NavLink key={to} to={to} end={to === '/'}>
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="header-actions">
        <button
          type="button"
          className="lang"
          onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
          aria-label={language === 'en' ? 'Switch to Hindi' : 'Switch to English'}
        >
          {language === 'en' ? 'हिन्दी' : 'ENGLISH'} ↗
        </button>
        <Link className="btn" to="/rooms">
          {t.book} <span>↗</span>
        </Link>
        <button
          type="button"
          className="menu-btn"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? '×' : '☰'}
        </button>
      </div>

      {menuOpen && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {links.map(([to, label]) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </NavLink>
          ))}
        </nav>
      )}
    </>
  );
}