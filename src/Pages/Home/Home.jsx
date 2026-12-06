
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import BookingBar from '../../Components/BookingBar/BookingBar';
import { images, menuCategories, rooms } from '../Data/siteData';
import Testimonial from '../Testimonial/Testimonial';
import './Home.css';

function HighlightIcon({ id }) {
  if (id === 'location') {
    return (
      <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    );
  }

  if (id === 'restaurant') {
    return (
      <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
        <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
        <path d="M7 2v20" />
        <path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
      <path d="M2 4v16" />
      <path d="M2 8h18a2 2 0 0 1 2 2v10" />
      <path d="M2 17h20" />
      <path d="M6 8v9" />
    </svg>
  );
}

export default function Home({ t, language }) {
  const [heroIndex, setHeroIndex] = useState(0);
  const [activeDishCat, setActiveDishCat] = useState('all');

  const heroImages = images.heroSlides;
  const featuredRooms = rooms.slice(0, 3);

  const allDishes = menuCategories.flatMap((cat) =>
    cat.items.map((item) => ({
      ...item,
      categoryId: cat.id,
      categoryName: cat[language],
    }))
  );

  const visibleDishes =
    activeDishCat === 'all'
      ? allDishes.slice(0, 6)
      : allDishes.filter((d) => d.categoryId === activeDishCat);

  useEffect(() => {
    const heroTimer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroImages.length);
    }, 6500);

    return () => clearInterval(heroTimer);
  }, [heroImages.length]);

  return (
    <>
      {/* 1. Asymmetric Editorial Hero */}
      <section
        id="home"
        className="hero"
        style={{ backgroundImage: `url('${heroImages[heroIndex]}')` }}
      >
        <div className="hero-overlay" />

        <div className="wrap hero-grid">
          <div className="hero-copy">
            <span className="hero-eyebrow">
              {t.hero.eyebrow}
            </span>

            <h1>
              {t.hero.headlineLead}
              <br />
              {t.hero.headlineMid}{' '}
              <span className="hero-highlight">
                {t.hero.headlineAccent}
              </span>
            </h1>

            <p>{t.hero.subtitle}</p>

            <div className="hero-buttons">
              <Link className="btn btn-amber" to="/rooms">
                {t.hero.primaryBtn}
                <span aria-hidden="true">→</span>
              </Link>

              <Link className="btn btn-outline-light" to="/menu">
                {t.hero.secondaryBtn}
              </Link>
            </div>

            <div className="hero-stats" aria-label="Property highlights">
              {t.hero.stats.map((s) => (
                <div className="hero-stat-item" key={s.label}>
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          <aside
            className="hero-crest-card"
            aria-label="Elite Escape Crest & Hours"
          >
            <div className="hero-crest-ring">
              <img
                src="/Logo.png"
                alt="Elite Escape Logo"
              />
            </div>

            <p className="hero-crest-caption">
              Aravalli Foothills · Udaipur, Rajasthan
            </p>

            <div className="hero-crest-hours">
              <span>Check-in 14:00</span>
              <span>·</span>
              <span>Dining 07:30 – 23:00</span>
            </div>

            <Link
              className="btn btn-amber btn-sm hero-crest-link"
              to="/menu"
            >
              Upload &amp; Browse Menu Photos
            </Link>
          </aside>
        </div>
      </section>

      {/* 2. Quick Availability Strip */}
      <section className="home-booking-strip bg-heritage-pattern">
        <BookingBar t={t} language={language} />
      </section>

      {/* 3. Signature Hospitality Pillars */}
      <section className="highlights-section bg-heritage-pattern">
        <div className="wrap">
          <div className="highlights-grid">
            {t.highlights.map((item) => (
              <article className="highlight-card" key={item.id}>
                <div className="highlight-icon">
                  <HighlightIcon id={item.id} />
                </div>

                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Menu & Dish Photography Showcase */}
      <section className="section section-white">
        <div className="wrap">
          <div className="section-header-center">
            <span className="eyebrow">
              {t.menuSection.eyebrow}
            </span>

            <h2>{t.menuSection.title}</h2>
            <div className="title-bar" />
            <p>{t.menuSection.subtitle}</p>
          </div>

          <div
            className="home-dish-filters"
            role="tablist"
            aria-label="Filter dishes"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeDishCat === 'all'}
              className={`dish-filter-pill ${
                activeDishCat === 'all' ? 'active' : ''
              }`}
              onClick={() => setActiveDishCat('all')}
            >
              All Specialties
            </button>

            {menuCategories.slice(0, 5).map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeDishCat === cat.id}
                className={`dish-filter-pill ${
                  activeDishCat === cat.id ? 'active' : ''
                }`}
                onClick={() => setActiveDishCat(cat.id)}
              >
                {cat[language]}
              </button>
            ))}
          </div>

          <div className="home-dish-grid">
            {visibleDishes.map((dish) => (
              <article
                className="home-dish-card"
                key={`${dish.categoryId}-${dish.en.name}`}
              >
                <div className="home-dish-photo">
                  <img
                    src={dish.photo}
                    alt={dish[language].name}
                    loading="lazy"
                  />

                  <span className="home-dish-badge">
                    {dish.categoryName}
                  </span>
                </div>

                <div className="home-dish-body">
                  <div className="home-dish-top">
                    <h3>{dish[language].name}</h3>
                    <span className="home-dish-price">
                      ₹{dish.price}
                    </span>
                  </div>

                  <p>{dish[language].desc}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="home-section-cta">
            <Link className="btn btn-espresso btn-pill" to="/menu">
              {t.menuSection.cta}
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 5. The Elite Escape Signature Experience */}
      <section className="section section-alt experience-section">
        <div className="wrap split experience-grid">
          <div className="experience-media">
            <img
              src={images.dining}
              alt="Elite Escape multi-cuisine courtyard dining room"
            />

            <div className="excellence-badge">
              <strong>{t.experience.badgeNum}</strong>
              <span>{t.experience.badgeText}</span>
            </div>
          </div>

          <div className="section-heading-left">
            <span className="eyebrow">
              {t.experience.eyebrow}
            </span>

            <h2>{t.experience.title}</h2>
            <div className="title-bar left" />

            <p className="body-copy">{t.experience.p1}</p>
            <p className="body-copy">{t.experience.p2}</p>

            <Link
              className="btn btn-amber experience-cta"
              to="/menu"
            >
              {t.experience.cta}
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Suites & Private Villas */}
      <section className="section bg-heritage-pattern">
        <div className="wrap">
          <div className="section-header-center">
            <span className="eyebrow">
              {t.roomsSection.eyebrow}
            </span>

            <h2>{t.roomsSection.title}</h2>
            <div className="title-bar" />
            <p>{t.roomsSection.subtitle}</p>
          </div>

          <div className="cards">
            {featuredRooms.map((room) => {
              const info = room[language];

              return (
                <article
                  className="heritage-room-card"
                  key={room.id}
                >
                  <div className="heritage-room-thumb">
                    <img
                      src={room.image}
                      alt={info.name}
                      loading="lazy"
                    />

                    <span className="room-size-chip">
                      {room.size}
                    </span>
                  </div>

                  <div className="heritage-room-body">
                    <span className="room-view-tag">
                      {info.view}
                    </span>

                    <h3>{info.name}</h3>
                    <p>{info.shortDesc}</p>

                    <div className="heritage-room-footer">
                      <div className="heritage-room-price">
                        {t.roomsSection.fromPrefix} ₹
                        {room.price.toLocaleString('en-IN')}

                        <span>
                          {t.roomsSection.perNightSuffix}
                        </span>
                      </div>

                      <Link
                        className="btn btn-outline-espresso btn-sm"
                        to={`/rooms/${room.id}`}
                      >
                        {t.roomsSection.detailsBtn} →
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="home-section-cta">
            <Link
              className="btn btn-amber btn-pill"
              to="/rooms"
            >
              {t.roomsSection.viewAll}
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Guest Testimonials */}
      <section className="home-testimonial-section">
        <Testimonial t={t} />
      </section>

    </>
  );
}
