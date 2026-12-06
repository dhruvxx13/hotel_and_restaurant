import React, { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import './Navbar.css';

export default function Navbar({ t }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    ['/', t.nav.home],
    ['/about', t.nav.about],
    ['/facilities', t.nav.facilities],
    ['/menu', t.nav.menu],
    ['/rooms', t.nav.rooms],
    ['/gallary', t.nav.gallery],
    ['/contact', t.nav.contact],
  ];

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <>
      <div className="nav-right">
        <nav className="nav" aria-label="Main navigation">
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === '/'}>
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <Link className="btn btn-espresso nav-cta" to="/rooms">
            {t.book}
          </Link>
          <button
            type="button"
            className="menu-btn"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {menuOpen && (
        <>
          <div
            className="mobile-nav-backdrop"
            aria-hidden="true"
            onClick={() => setMenuOpen(false)}
          />
          <nav
            id="mobile-navigation-drawer"
            className="mobile-nav"
            aria-label="Mobile navigation"
          >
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
            <Link
              className="btn btn-amber mobile-cta"
              to="/rooms"
              onClick={() => setMenuOpen(false)}
            >
              {t.book}
            </Link>
          </nav>
        </>
      )}
    </>
  );
}
