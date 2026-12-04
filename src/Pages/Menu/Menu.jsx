import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../../Components/PageHero/PageHero';
import { images, menuCategories } from '../Data/siteData';
import './Menu.css';

export default function Menu({ t, language, standalone = true }) {
  const [activeCategory, setActiveCategory] = useState(menuCategories[0].id);
  const [resDate, setResDate] = useState(new Date().toISOString().split('T')[0]);
  const [resTime, setResTime] = useState('19:30');
  const [resGuests, setResGuests] = useState('2');
  const [resSeating, setResSeating] = useState(t.menu.seatingOptions[0]);
  const [resName, setResName] = useState('');
  const [resRef, setResRef] = useState('');

  const m = t.menu;
  const currentMenu =
    menuCategories.find((cat) => cat.id === activeCategory) || menuCategories[0];

  const handleTableSubmit = (e) => {
    e.preventDefault();
    setResRef(`EE-TBL-${Math.floor(1000 + Math.random() * 9000)}`);
  };

  return (
    <>
      {standalone && (
        <PageHero
          tag={m.tag}
          title={m.title}
          subtitle={m.subtitle}
          image={images.dining}
        />
      )}

      <section id="menu" className="section offerings">
        <div className="wrap">
          <div className="section-heading">
            <div>
              <div className="eyebrow">{m.tag}</div>
              <h2>{m.title}</h2>
            </div>
            <p className="body-copy">{m.subtitle}</p>
          </div>

          <div className="menu-tabs" role="tablist" aria-label="Menu categories">
            {menuCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                className={`menu-tab ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat[language]}
              </button>
            ))}
          </div>

          <div className="menu-grid">
            {currentMenu.items.map((item) => (
              <article className="menu-item" key={item.en.name}>
                <span className="menu-tag">
                  {language === 'en' ? item.tagEn : item.tagHi}
                </span>
                <div className="menu-item-head">
                  <h3>{item[language].name}</h3>
                  <span className="menu-price">₹{item.price}</span>
                </div>
                <p>{item[language].desc}</p>
              </article>
            ))}
          </div>

          {!standalone && (
            <div style={{ marginTop: 32 }}>
              <Link className="btn" to="/menu#table-reservation">
                {m.reserveTitle} <span>↗</span>
              </Link>
            </div>
          )}
        </div>
      </section>

      {standalone && (
        <section id="table-reservation" className="page-content">
          <div className="wrap contact-grid">
            <div>
              <div className="eyebrow">{m.tag}</div>
              <h2>{m.reserveTitle}</h2>
              <p className="body-copy">{m.reserveDesc}</p>
              <div className="contact-details">
                <p>
                  <b>{t.contact.address}</b>
                  <br />
                  {t.contact.addressText}
                </p>
                <p>
                  <b>{t.contact.email}</b>
                  <br />
                  {t.contact.emailText}
                </p>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleTableSubmit}>
              <div className="form-field">
                <label htmlFor="res-name">{m.resName}</label>
                <input
                  id="res-name"
                  required
                  value={resName}
                  onChange={(e) => {
                    setResName(e.target.value);
                    setResRef('');
                  }}
                />
              </div>

              <div className="form-field">
                <label htmlFor="res-guests">{m.resGuests}</label>
                <select
                  id="res-guests"
                  value={resGuests}
                  onChange={(e) => {
                    setResGuests(e.target.value);
                    setResRef('');
                  }}
                >
                  {[1, 2, 3, 4, 5, 6, 8].map((n) => (
                    <option key={n} value={n}>
                      {n} {t.guest}
                      {n > 1 && t.guest === 'Guest' ? 's' : ''}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="res-date">{m.resDate}</label>
                <input
                  id="res-date"
                  type="date"
                  required
                  value={resDate}
                  onChange={(e) => {
                    setResDate(e.target.value);
                    setResRef('');
                  }}
                />
              </div>

              <div className="form-field">
                <label htmlFor="res-time">{m.resTime}</label>
                <select
                  id="res-time"
                  value={resTime}
                  onChange={(e) => {
                    setResTime(e.target.value);
                    setResRef('');
                  }}
                >
                  {['12:30', '13:30', '19:00', '19:30', '20:30', '21:30'].map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-field full">
                <label htmlFor="res-seating">{m.resSeating}</label>
                <select
                  id="res-seating"
                  value={resSeating}
                  onChange={(e) => {
                    setResSeating(e.target.value);
                    setResRef('');
                  }}
                >
                  {m.seatingOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-field full">
                <button className="btn" type="submit">
                  {m.resConfirmBtn} ↗
                </button>
                {resRef && (
                  <p className="notice" role="status">
                    {m.resSuccess} {resRef} ({resDate} · {resTime})
                  </p>
                )}
              </div>
            </form>
          </div>
        </section>
      )}
    </>
  );
}