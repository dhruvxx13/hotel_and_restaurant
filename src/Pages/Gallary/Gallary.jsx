import React, { useEffect, useState } from 'react';
import PageHero from '../../Components/PageHero/PageHero';
import { galleryItems, images } from '../Data/siteData';
import './Gallary.css';

export default function Gallary({ t, language, standalone = true }) {
  const [filter, setFilter] = useState('all');
  const [lightboxItem, setLightboxItem] = useState(null);
  const g = t.gallery;

  useEffect(() => {
    if (!lightboxItem) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem]);

  const visibleItems =
    filter === 'all'
      ? galleryItems
      : galleryItems.filter((item) => item.category === filter);

  return (
    <>
      {standalone && (
        <PageHero
          tag={g.tag}
          title={g.title}
          subtitle={g.subtitle}
          image={images.pool}
        />
      )}

      <section id="gallary" className="section bg-heritage-pattern">
        <div className="wrap">
          <div className="section-header-center">
            <span className="eyebrow">{g.tag}</span>
            <h2>{g.title}</h2>
            <div className="title-bar" />
            <p>{g.subtitle}</p>
          </div>

          <div className="menu-tabs" role="tablist" aria-label="Gallery filter">
            {g.filters.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                className={`menu-tab ${filter === tab.id ? 'active' : ''}`}
                onClick={() => setFilter(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="gallery-grid">
            {visibleItems.map((item) => {
              const meta = item[language];
              return (
                <button
                  type="button"
                  className="gallery-card"
                  key={item.id}
                  onClick={() => setLightboxItem(item)}
                  aria-label={`${meta.title} — ${meta.caption}`}
                >
                  <img src={item.image} alt={meta.title} loading="lazy" />
                  <div className="gallery-caption">
                    <strong>{meta.title}</strong>
                    <span>{meta.caption}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {lightboxItem && (
          <div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem[language].title}
            onClick={() => setLightboxItem(null)}
          >
            <div className="lightbox-inner" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className="lightbox-close"
                aria-label="Close preview"
                onClick={() => setLightboxItem(null)}
              >
                ×
              </button>
              <img
                src={lightboxItem.image}
                alt={lightboxItem[language].title}
              />
              <div className="lightbox-meta">
                <strong>{lightboxItem[language].title}</strong>
                <p>{lightboxItem[language].caption}</p>
              </div>
            </div>
          </div>
        )}
      </section>
    </>
  );
}
