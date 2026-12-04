import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../Navbar/Navbar';
import './Header.css';

export function BrandMark() {
  return (
    <>
      <span className="brand-mark">
        <span>e</span>
      </span>
      <span>
        <strong>ELITE ESCAPE</strong>
        <small>HOTEL &amp; RESTAURANT</small>
      </span>
    </>
  );
}

export default function Header({ language, setLanguage, t }) {
  return (
    <>
      <div className="topbar">
        <div className="wrap">
          <span>{t.welcome}</span>
          <span>{t.locationTag}</span>
        </div>
      </div>

      <header className="header">
        <div className="wrap">
          <Link className="brand" to="/" aria-label="Elite Escape home">
            <BrandMark />
          </Link>
          <Navbar language={language} setLanguage={setLanguage} t={t} />
        </div>
      </header>
    </>
  );
}