
import React, { useEffect, useState, useCallback } from 'react';
import PageHero from '../../Components/PageHero/PageHero';

import {
  galleryItems,
  images
} from '../Data/siteData';

import './Gallary.css';

export default function Gallary({
  t,
  language,
  standalone = true
}) {
  const [filter, setFilter] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const g = t?.gallery || {};

  // Combine existing and new gallery photos
  const allGalleryItems = [
    ...galleryItems,
  ];

  // Filter gallery images
  const visibleItems =
    filter === 'all'
      ? allGalleryItems
      : allGalleryItems.filter(
          (item) => item.category === filter
        );

  const activeItem =
    lightboxIndex !== null
      ? visibleItems[lightboxIndex]
      : null;

  // Language support
  const getMeta = (item) =>
    item?.[language] || item?.en || {
      title: 'Gallery',
      caption: ''
    };

  // Close preview
  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  // Previous image
  const showPrevious = useCallback(() => {
    if (visibleItems.length <= 1) return;

    setLightboxIndex((current) =>
      current === 0
        ? visibleItems.length - 1
        : current - 1
    );
  }, [visibleItems.length]);

  // Next image
  const showNext = useCallback(() => {
    if (visibleItems.length <= 1) return;

    setLightboxIndex((current) =>
      current === visibleItems.length - 1
        ? 0
        : current + 1
    );
  }, [visibleItems.length]);

  // Keyboard navigation
  useEffect(() => {
    if (lightboxIndex === null) return undefined;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrevious();
      if (e.key === 'ArrowRight') showNext();
    };

    document.body.style.overflow = 'hidden';

    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';

      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, showNext, showPrevious]);

  // Gallery filters
  const filters = g.filters || [
    { id: 'all', label: 'All' },

    ...Array.from(
      new Set(
        allGalleryItems.map((item) => item.category)
      )
    )
      .filter(Boolean)
      .map((category) => ({
        id: category,
        label: category
      }))
  ];

  return (
    <>
      {/* Page Hero */}
      {standalone && (
        <PageHero
          tag={g.tag || 'Our Gallery'}
          title={g.title || 'Explore Our Gallery'}
          subtitle={
            g.subtitle ||
            'Discover the Elite Escape experience.'
          }
          image={images.pool}
        />
      )}

      <section
        id="gallery"
        className="section bg-heritage-pattern gallery-section"
      >
        <div className="wrap">

          {/* Gallery Heading */}
          <div className="section-header-center gallery-heading">

            <span className="eyebrow">
              {g.tag || 'Our Gallery'}
            </span>

            <h2>
              {g.title || 'Explore Our Gallery'}
            </h2>

            <div className="title-bar" />

            <p>
              {g.subtitle ||
                'Explore our rooms, dining, hospitality and memorable experiences.'}
            </p>

          </div>

          {/* Gallery Filters */}
          <div
            className="menu-tabs gallery-tabs"
            role="tablist"
            aria-label="Gallery filter"
          >
            {filters.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                className={`menu-tab ${
                  filter === tab.id ? 'active' : ''
                }`}
                onClick={() => {
                  setFilter(tab.id);
                  setLightboxIndex(null);
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Gallery Images */}
          {visibleItems.length > 0 ? (
            <div className="gallery-grid">

              {visibleItems.map((item, index) => {
                const meta = getMeta(item);

                return (
                  <button
                    type="button"
                    className="gallery-card"
                    key={item.id}
                    onClick={() => setLightboxIndex(index)}
                    aria-label={`View ${meta.title}`}
                  >
                    <div className="gallery-image-wrap">

                      <img
                        src={item.image}
                        alt={meta.title}
                        loading="lazy"
                      />

                      <span
                        className="gallery-view-icon"
                        aria-hidden="true"
                      >
                        +
                      </span>

                    </div>

                    <div className="gallery-caption">
                      <strong>{meta.title}</strong>
                      <span>{meta.caption}</span>
                    </div>

                  </button>
                );
              })}

            </div>
          ) : (
            <p className="gallery-empty">
              No images available in this category.
            </p>
          )}

        </div>

        {/* Lightbox Preview */}
        {activeItem && (
          <div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={getMeta(activeItem).title}
            onClick={closeLightbox}
          >
            <div
              className="lightbox-inner"
              onClick={(e) => e.stopPropagation()}
            >

              {/* Close Button */}
              <button
                type="button"
                className="lightbox-close"
                aria-label="Close preview"
                onClick={closeLightbox}
              >
                ×
              </button>

              {/* Previous / Next */}
              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    className="lightbox-arrow lightbox-prev"
                    aria-label="Previous image"
                    onClick={showPrevious}
                  >
                    ‹
                  </button>

                  <button
                    type="button"
                    className="lightbox-arrow lightbox-next"
                    aria-label="Next image"
                    onClick={showNext}
                  >
                    ›
                  </button>
                </>
              )}

              {/* Preview Image */}
              <img
                src={activeItem.image}
                alt={getMeta(activeItem).title}
              />

              {/* Image Details */}
              <div className="lightbox-meta">

                <strong>
                  {getMeta(activeItem).title}
                </strong>

                <p>
                  {getMeta(activeItem).caption}
                </p>

                <span className="lightbox-count">
                  {lightboxIndex + 1} / {visibleItems.length}
                </span>

              </div>

            </div>
          </div>
        )}

      </section>
    </>
  );
}
