
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../Navbar/Navbar';
import './Header.css';

export function BrandMark({ inverse = false }) {
  return (
    <span className={`brand-wrap ${inverse ? 'inverse' : ''}`}>
      <span className="brand-crest">
        <img src="/Logo.png" alt="Elite Escape Logo" />
      </span>

      <span className="brand-stack">
        <strong>Elite Escape</strong>
        <small>HOTEL &amp; RESTAURANT</small>
      </span>
    </span>
  );
}

export default function Header({ t }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="header">
      <div className="wrap">

        <Link
          className="brand"
          to="/"
          aria-label="Elite Escape home"
          onClick={closeMenu}
        >
          <BrandMark />
        </Link>

        <div
          className={`header-nav ${menuOpen ? 'menu-open' : ''}`}
          id="header-navigation"
        >
          <Navbar t={t} onNavigate={closeMenu} />
        </div>

        {/* MOBILE MENU */}
        <button
          className={`menu-toggle ${menuOpen ? 'active' : ''}`}
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="header-navigation"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

      </div>
    </header>
  );
}
