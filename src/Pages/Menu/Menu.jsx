
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { menuCategories } from '../Data/siteData';
import './Menu.css';

// Related food images
const RELATED_FOOD_PHOTOS = {
  tandoori:
    'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=900&q=85',

  paneer:
    'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=900&q=85',

  curry:
    'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=900&q=85',

  dal:
    'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=85',

  biryani:
    'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=900&q=85',

  pasta:
    'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=900&q=85',

  pizza:
    'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=85',

  chinese:
    'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=900&q=85',

  manchurian:
    'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=900&q=85',

  breakfast:
    'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=900&q=85',

  chai:
    'https://images.unsplash.com/photo-1561336313-0bd5e0b27ec8?auto=format&fit=crop&w=900&q=85',

  dessert:
    'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=85',

  sweet:
    'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=85',

  mocktail:
    'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=900&q=85',

  lassi:
    'https://images.unsplash.com/photo-1571006682889-7e6416645168?auto=format&fit=crop&w=900&q=85',

  default:
    'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=85',
};

// Find related food image
const getRelatedPhoto = (title = '', categoryTitle = '') => {
  const text = `${title} ${categoryTitle}`.toLowerCase();

  if (
    text.includes('tandoor') ||
    text.includes('tikka') ||
    text.includes('kebab')
  ) {
    return RELATED_FOOD_PHOTOS.tandoori;
  }

  if (text.includes('paneer') || text.includes('kofta')) {
    return RELATED_FOOD_PHOTOS.paneer;
  }

  if (
    text.includes('biryani') ||
    text.includes('pulao') ||
    text.includes('rice')
  ) {
    return RELATED_FOOD_PHOTOS.biryani;
  }

  if (text.includes('dal') || text.includes('kadhi')) {
    return RELATED_FOOD_PHOTOS.dal;
  }

  if (
    text.includes('main course') ||
    text.includes('curry') ||
    text.includes('masala') ||
    text.includes('sabzi')
  ) {
    return RELATED_FOOD_PHOTOS.curry;
  }

  if (text.includes('pizza') || text.includes('garlic bread')) {
    return RELATED_FOOD_PHOTOS.pizza;
  }

  if (
    text.includes('pasta') ||
    text.includes('italian') ||
    text.includes('penne') ||
    text.includes('alfredo')
  ) {
    return RELATED_FOOD_PHOTOS.pasta;
  }

  if (
    text.includes('manchurian') ||
    text.includes('spring roll') ||
    text.includes('chilli')
  ) {
    return RELATED_FOOD_PHOTOS.manchurian;
  }

  if (
    text.includes('chinese') ||
    text.includes('oriental') ||
    text.includes('noodle') ||
    text.includes('hakka')
  ) {
    return RELATED_FOOD_PHOTOS.chinese;
  }

  if (
    text.includes('chai') ||
    text.includes('tea') ||
    text.includes('coffee')
  ) {
    return RELATED_FOOD_PHOTOS.chai;
  }

  if (
    text.includes('breakfast') ||
    text.includes('dosa') ||
    text.includes('idli') ||
    text.includes('poha') ||
    text.includes('paratha')
  ) {
    return RELATED_FOOD_PHOTOS.breakfast;
  }

  if (
    text.includes('gulab') ||
    text.includes('jalebi') ||
    text.includes('rasmalai') ||
    text.includes('halwa') ||
    text.includes('sweet')
  ) {
    return RELATED_FOOD_PHOTOS.sweet;
  }

  if (
    text.includes('dessert') ||
    text.includes('brownie') ||
    text.includes('ice cream') ||
    text.includes('cake')
  ) {
    return RELATED_FOOD_PHOTOS.dessert;
  }

  if (
    text.includes('lassi') ||
    text.includes('shake') ||
    text.includes('smoothie')
  ) {
    return RELATED_FOOD_PHOTOS.lassi;
  }

  if (
    text.includes('mocktail') ||
    text.includes('beverage') ||
    text.includes('cooler') ||
    text.includes('mojito') ||
    text.includes('drink')
  ) {
    return RELATED_FOOD_PHOTOS.mocktail;
  }

  return RELATED_FOOD_PHOTOS.default;
};

// Category name
const getCategoryName = (category, language = 'en') => {
  if (!category) return 'Our Special Selection';

  const translated = category[language];

  if (translated && typeof translated === 'object') {
    return (
      translated.name ||
      category.en?.name ||
      category.id ||
      'Menu'
    );
  }

  if (typeof translated === 'string') {
    return translated;
  }

  return (
    category.en?.name ||
    category.en ||
    category.id ||
    'Menu'
  );
};

// Dish name
const getDishName = (item, language = 'en') => {
  return (
    item?.[language]?.name ||
    item?.en?.name ||
    item?.name ||
    'Vegetarian Dish'
  );
};

// Dish description
const getDishDescription = (item, language = 'en') => {
  return (
    item?.[language]?.desc ||
    item?.en?.desc ||
    item?.desc ||
    'Freshly prepared with quality ingredients.'
  );
};

// Main Menu Component
export default function Menu({
  t,
  language = 'en',
  standalone = true,
}) {
  const categories = Array.isArray(menuCategories)
    ? menuCategories
    : [];

  const [selectedCategory, setSelectedCategory] = useState('all');

  if (!categories.length) {
    return (
      <section className="menu-empty">
        <h2>Menu is currently unavailable</h2>
        <p>Please add menu categories in siteData.jsx.</p>
      </section>
    );
  }

  const visibleCategories =
    selectedCategory === 'all'
      ? categories
      : categories.filter(
          (cat, idx) =>
            (cat.id || String(idx)) === selectedCategory
        );

  return (
    <>
      <section className="mb-menu-section" id="menu">
        <div className="mb-menu-container">

          {/* TOP EDITORIAL HEADER */}
          <header className="mb-menu-header">
            <span className="mb-menu-eyebrow">
              <span />
              PURE VEGETARIAN RESTAURANT
              <span />
            </span>

            <h1>Our Vegetarian Menu</h1>

            <div className="mb-menu-divider" />

            <p>
              Explore delicious pure vegetarian dishes, fresh
              ingredients, and signature flavours crafted for
              every occasion.
            </p>

            <div className="mb-pure-veg-badge">
              <span className="veg-symbol">
                <span />
              </span>
              100% PURE VEGETARIAN &amp; JAIN OPTIONS
            </div>
          </header>

          {/* CATEGORY FILTER BAR */}
          <nav
            className="mb-category-bar"
            aria-label="Menu categories"
          >
            <button
              type="button"
              className={
                selectedCategory === 'all' ? 'active' : ''
              }
              onClick={() => setSelectedCategory('all')}
            >
              All Specialties
            </button>

            {categories.map((category, index) => {
              const catKey = category.id || String(index);

              return (
                <button
                  type="button"
                  key={catKey}
                  className={
                    selectedCategory === catKey ? 'active' : ''
                  }
                  onClick={() => setSelectedCategory(catKey)}
                >
                  {getCategoryName(category, language)}
                </button>
              );
            })}
          </nav>

          {/* MENU SECTIONS */}
          <div className="mb-menu-sections">
            {visibleCategories.map((category, catIdx) => {
              const catName = getCategoryName(
                category,
                language
              );

              const catEnglishName =
                category.en?.name ||
                category.id ||
                catName;

              const categoryPhoto =
                category.image ||
                getRelatedPhoto('', catEnglishName);

              const dishes = Array.isArray(category.items)
                ? category.items
                : [];

              return (
                <div
                  className="mb-category-block"
                  key={category.id || catIdx}
                >
                  {/* CATEGORY BANNER HEADER */}
                  <div className="mb-category-head">
                    <div className="mb-category-title-wrap">
                      <span className="mb-category-tag">
                        OUR SELECTION
                      </span>

                      <h2>{catName}</h2>

                      <p>
                        A celebration of fresh ingredients,
                        traditional flavours and carefully
                        prepared vegetarian cuisine.
                      </p>
                    </div>

                    <div className="mb-category-thumb">
                      <img
                        src={categoryPhoto}
                        alt={catName}
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.src =
                            RELATED_FOOD_PHOTOS.default;
                        }}
                      />
                    </div>
                  </div>

                  {/* DISHES GRID */}
                  {dishes.length > 0 ? (
                    <div className="mb-dishes-grid">
                      {dishes.map((item, dishIdx) => {
                        const dishEnglishName =
                          item?.en?.name ||
                          item?.name ||
                          '';

                        const dishPhoto =
                          item.photo ||
                          getRelatedPhoto(
                            dishEnglishName,
                            catEnglishName
                          );

                        return (
                          <article
                            className="mb-dish-card"
                            key={
                              item.id ||
                              `${catIdx}-${dishIdx}`
                            }
                          >
                            <div className="mb-dish-img">
                              <img
                                src={dishPhoto}
                                alt={getDishName(
                                  item,
                                  language
                                )}
                                loading="lazy"
                                onError={(e) => {
                                  e.currentTarget.onerror = null;
                                  e.currentTarget.src =
                                    categoryPhoto ||
                                    RELATED_FOOD_PHOTOS.default;
                                }}
                              />
                            </div>

                            <div className="mb-dish-body">
                              <div className="mb-dish-top">
                                <h3>
                                  {getDishName(
                                    item,
                                    language
                                  )}
                                </h3>

                                <span className="mb-dish-dots" />

                                <strong className="mb-dish-price">
                                  ₹{item.price ?? '—'}
                                </strong>
                              </div>

                              <p className="mb-dish-desc">
                                {getDishDescription(
                                  item,
                                  language
                                )}
                              </p>

                              <span className="mb-dish-veg">
                                <span className="veg-symbol small">
                                  <span />
                                </span>

                                {item.tagEn ||
                                  'Pure Vegetarian'}
                              </span>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="mb-no-dishes">
                      Dishes will be added soon.
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* RESERVATION CTA */}
      {standalone && (
        <section className="menu-book-reservation">
          <div className="menu-reservation-inner">
            <span className="mb-menu-eyebrow">
              A TABLE AWAITS YOU
            </span>

            <h2>Enjoy a Special Dining Experience</h2>

            <p>
              Join us for a memorable meal with fresh
              vegetarian flavours and warm hospitality.
            </p>

            <Link
              to="/contact"
              className="menu-reserve-button"
            >
              Reserve Your Table <span>→</span>
            </Link>
          </div>
        </section>
      )}
    </>
  );
}
