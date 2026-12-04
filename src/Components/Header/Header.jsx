
import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../Navbar/Navbar';
import './Header.css';

// Brand Logo Component
export function BrandMark({ inverse = false }) {
  return (
    <span className={`brand-wrap ${inverse ? 'inverse' : ''}`}>

      <span className="brand-crest">
        <img
          src="/Logo.png"
          alt="Elite Escape Logo"
        />
      </span>

      <span className="brand-stack">
        <strong>Elite Escape</strong>
        <small>HOTEL &amp; RESTAURANT</small>
      </span>

    </span>
  );
}

// Header Component
export default function Header({ t }) {
  return (
    <header className="header">

      <div className="wrap">

        {/* Website Logo */}
        <Link
          className="brand"
          to="/"
          aria-label="Elite Escape home"
        >
          <BrandMark />
        </Link>

        {/* Navigation */}
        <Navbar t={t} />

      </div>

    </header>
  );
}
