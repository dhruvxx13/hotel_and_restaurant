
import React, { useEffect, useRef, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';

import PageHero from '../../Components/PageHero/PageHero';
import { images, menuCategories } from '../Data/siteData';
import './Menu.css';

const STORAGE_KEY = 'elite_escape_custom_menu_items_v1';

function readStoredDishes() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function resizeImageToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onerror = () =>
      reject(new Error('Could not read selected file.'));

    reader.onload = () => {
      const img = new Image();

      img.onerror = () =>
        reject(new Error('Invalid image file.'));

      img.onload = () => {
        const maxDim = 900;
        const scale = Math.min(
          1,
          maxDim / Math.max(img.width, img.height)
        );

        const canvas = document.createElement('canvas');

        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);

        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };

      img.src = reader.result;
    };

    reader.readAsDataURL(file);
  });
}

export default function Menu({ t, language, standalone = true }) {
  const [searchParams, setSearchParams] = useSearchParams();

  const paramCategory = searchParams.get('category');

  const [activeCategory, setActiveCategory] = useState(
    menuCategories.some((c) => c.id === paramCategory)
      ? paramCategory
      : menuCategories[0].id
  );

  const [customDishes, setCustomDishes] = useState(readStoredDishes);
  const [uploadOpen, setUploadOpen] = useState(false);

  const [dishCategory, setDishCategory] = useState(
    menuCategories.some((c) => c.id === paramCategory)
      ? paramCategory
      : menuCategories[0].id
  );

  const [dishName, setDishName] = useState('');
  const [dishPrice, setDishPrice] = useState('');
  const [dishTag, setDishTag] = useState("Chef's Special");
  const [dishDesc, setDishDesc] = useState('');
  const [dishPhoto, setDishPhoto] = useState('');

  const [uploadError, setUploadError] = useState('');
  const [uploadSuccess, setUploadSuccess] = useState('');

  const fileInputRef = useRef(null);

  const [resDate, setResDate] = useState(
    new Date().toISOString().split('T')[0]
  );

  const [resTime, setResTime] = useState('19:30');
  const [resGuests, setResGuests] = useState('2');

  const [resSeating, setResSeating] = useState(
    t.menu.seatingOptions[0]
  );

  const [resName, setResName] = useState('');
  const [resRef, setResRef] = useState('');

  const m = t.menu;

  useEffect(() => {
    if (
      paramCategory &&
      menuCategories.some((c) => c.id === paramCategory)
    ) {
      setActiveCategory(paramCategory);
      setDishCategory(paramCategory);
    }
  }, [paramCategory]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(customDishes)
      );
    } catch {
      console.warn('Unable to save custom dishes.');
    }
  }, [customDishes]);

  const currentMenu =
    menuCategories.find((cat) => cat.id === activeCategory) ||
    menuCategories[0];

  const categoryCustomItems = customDishes.filter(
    (item) => item.categoryId === activeCategory
  );

  const combinedItems = [
    ...categoryCustomItems,
    ...currentMenu.items
  ];

  const handleSelectCategory = (id) => {
    setActiveCategory(id);
    setDishCategory(id);

    if (standalone) {
      setSearchParams({ category: id });
    }
  };

  const handlePhotoChange = async (e) => {
    const file = e.target.files?.[0];

    setUploadError('');
    setUploadSuccess('');

    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setUploadError(
        'Please select a valid image file (JPG, PNG, or WebP).'
      );
      return;
    }

    try {
      const dataUrl = await resizeImageToDataUrl(file);
      setDishPhoto(dataUrl);
    } catch (err) {
      setUploadError(
        err.message || 'Unable to process image.'
      );
    }
  };

  const handleUploadSubmit = (e) => {
    e.preventDefault();

    setUploadError('');
    setUploadSuccess('');

    if (!dishPhoto) {
      setUploadError('Please upload a dish photo first.');
      return;
    }

    const newItem = {
      id: `custom-${Date.now()}`,
      categoryId: dishCategory,
      price: Number(dishPrice) || 550,
      tagEn: dishTag.trim() || 'Uploaded Special',
      photo: dishPhoto,
      custom: true,
      en: {
        name: dishName.trim(),
        desc:
          dishDesc.trim() ||
          'Freshly prepared kitchen specialty uploaded to the Elite Escape menu.'
      }
    };

    setCustomDishes((prev) => [newItem, ...prev]);

    setActiveCategory(dishCategory);

    if (standalone) {
      setSearchParams({ category: dishCategory });
    }

    setDishName('');
    setDishPrice('');
    setDishDesc('');
    setDishPhoto('');

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }

    setUploadSuccess(
      'Dish photo uploaded and added to the menu!'
    );
  };

  const handleRemoveCustom = (id) => {
    setCustomDishes((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  const handleTableSubmit = (e) => {
    e.preventDefault();

    setResRef(
      `EE-TBL-${Math.floor(1000 + Math.random() * 9000)}`
    );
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

      <section id="menu" className="section bg-heritage-pattern">
        <div className="wrap">

          <div className="section-header-center">
            <span className="eyebrow">{m.tag}</span>
            <h2>{m.title}</h2>
            <div className="title-bar" />
            <p>{m.subtitle}</p>
          </div>

          <div className="menu-toolbar">

            <div
              className="menu-tabs"
              role="tablist"
              aria-label="Menu categories"
            >
              {menuCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat.id}
                  className={`menu-tab ${
                    activeCategory === cat.id ? 'active' : ''
                  }`}
                  onClick={() => handleSelectCategory(cat.id)}
                >
                  {cat[language]}
                </button>
              ))}
            </div>

            <button
              type="button"
              className="btn btn-amber menu-upload-toggle"
              aria-expanded={uploadOpen}
              onClick={() => {
                setUploadOpen((prev) => !prev);
                setUploadSuccess('');
                setUploadError('');
              }}
            >
              {uploadOpen
                ? 'Close Photo Upload'
                : '+ Upload Menu Photo'}
            </button>

          </div>

          {uploadOpen && (
            <form
              className="menu-upload-panel"
              onSubmit={handleUploadSubmit}
            >

              <div className="menu-upload-header">
                <div>
                  <h3>Upload New Menu Photo</h3>
                  <p>
                    Add a dish photo from your phone, tablet,
                    or desktop. Saved locally for instant preview.
                  </p>
                </div>
              </div>

              <div className="menu-upload-grid">

                <div className="menu-upload-dropzone">

                  <label
                    htmlFor="dish-photo-input"
                    className="dropzone-label"
                  >
                    {dishPhoto ? (
                      <img
                        src={dishPhoto}
                        alt="Uploaded dish preview"
                        className="dropzone-preview"
                      />
                    ) : (
                      <div className="dropzone-placeholder">
                        <span className="dropzone-icon">
                          📷
                        </span>
                        <strong>
                          Choose or Capture Dish Photo
                        </strong>
                        <small>
                          JPG, PNG or WebP from any device
                        </small>
                      </div>
                    )}
                  </label>

                  <input
                    ref={fileInputRef}
                    id="dish-photo-input"
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoChange}
                    className="sr-file-input"
                  />

                </div>

                <div className="menu-upload-fields">

                  <div className="form-field">
                    <label htmlFor="upload-cat">
                      Category
                    </label>

                    <select
                      id="upload-cat"
                      value={dishCategory}
                      onChange={(e) =>
                        setDishCategory(e.target.value)
                      }
                    >
                      {menuCategories.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {cat[language]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-field">
                    <label htmlFor="upload-name">
                      Dish Name
                    </label>

                    <input
                      id="upload-name"
                      required
                      placeholder="e.g. Royal Dal Baati Platter"
                      value={dishName}
                      onChange={(e) =>
                        setDishName(e.target.value)
                      }
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="upload-price">
                      Price (₹)
                    </label>

                    <input
                      id="upload-price"
                      type="number"
                      min="50"
                      required
                      placeholder="650"
                      value={dishPrice}
                      onChange={(e) =>
                        setDishPrice(e.target.value)
                      }
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="upload-tag">
                      Label / Tag
                    </label>

                    <input
                      id="upload-tag"
                      placeholder="Chef's Special"
                      value={dishTag}
                      onChange={(e) =>
                        setDishTag(e.target.value)
                      }
                    />
                  </div>

                  <div className="form-field full">
                    <label htmlFor="upload-desc">
                      Short Description
                    </label>

                    <textarea
                      id="upload-desc"
                      rows="2"
                      placeholder="Key ingredients and serving style..."
                      value={dishDesc}
                      onChange={(e) =>
                        setDishDesc(e.target.value)
                      }
                    />
                  </div>

                  <div className="form-field full upload-submit-row">

                    <button
                      type="submit"
                      className="btn btn-espresso"
                    >
                      Save Dish to Menu
                    </button>

                    {uploadError && (
                      <p className="upload-error" role="alert">
                        {uploadError}
                      </p>
                    )}

                    {uploadSuccess && (
                      <p className="notice" role="status">
                        {uploadSuccess}
                      </p>
                    )}

                  </div>
                </div>
              </div>
            </form>
          )}

          <div className="menu-grid">

            {combinedItems.map((item) => (
              <article
                className="menu-item"
                key={item.id || `${activeCategory}-${item.en.name}`}
              >

                <div className="menu-item-photo">
                  <img
                    src={item.photo || currentMenu.image}
                    alt={item[language].name}
                    loading="lazy"
                  />

                  <span className="menu-tag">
                    {item.tagEn}
                  </span>
                </div>

                <div className="menu-item-body">

                  <div className="menu-item-head">
                    <h3>{item[language].name}</h3>
                    <span className="menu-price">
                      ₹{item.price}
                    </span>
                  </div>

                  <p>{item[language].desc}</p>

                  {item.custom && (
                    <button
                      type="button"
                      className="menu-remove-btn"
                      onClick={() => handleRemoveCustom(item.id)}
                    >
                      Remove uploaded photo
                    </button>
                  )}

                </div>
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
        <section
          id="table-reservation"
          className="page-content section-white"
        >

          <div className="wrap contact-grid">

            <div className="section-heading-left">

              <span className="eyebrow">{m.tag}</span>
              <h2>{m.reserveTitle}</h2>
              <div className="title-bar left" />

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

            <form
              className="contact-form"
              onSubmit={handleTableSubmit}
            >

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
                      {n} {t.guest}{n > 1 ? 's' : ''}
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
                  min={new Date().toISOString().split('T')[0]}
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
                  {[
                    '12:30',
                    '13:30',
                    '19:00',
                    '19:30',
                    '20:30',
                    '21:30'
                  ].map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-field full">
                <label htmlFor="res-seating">
                  {m.resSeating}
                </label>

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

                <button className="btn btn-amber" type="submit">
                  {m.resConfirmBtn} →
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
