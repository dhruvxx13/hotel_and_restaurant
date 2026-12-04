<<<<<<< HEAD
import React, { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
=======
<<<<<<< HEAD
import React, { useState, useEffect } from "react";
import "./Menu.css";

/* =================================
   MENU DISHES
================================= */

const dishes = [
  {
    id: 1,
    name: "Truffle Mushroom Pizza",
    category: "SIGNATURE PIZZA",
    price: 349,
    tag: "CHEF'S SPECIAL",
    description: "Wood-fired pizza topped with truffle sauce, fresh mushrooms and mozzarella cheese.",
    image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=900&q=85"
  },
  {
    id: 2,
    name: "Smoky Paneer Tikka",
    category: "INDIAN STARTER",
    price: 279,
    tag: "BESTSELLER",
    description: "Soft paneer cubes marinated in aromatic spices and grilled to perfection.",
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=900&q=85"
  },
  {
    id: 3,
    name: "Creamy Alfredo Pasta",
    category: "ITALIAN CLASSIC",
    price: 329,
    tag: "POPULAR",
    description: "Delicious pasta tossed in a rich and creamy Alfredo sauce.",
    image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=900&q=85"
  },
  {
    id: 4,
    name: "Royal Veg Thali",
    category: "INDIAN SPECIAL",
    price: 399,
    tag: "ROYAL CHOICE",
    description: "A traditional Indian platter featuring a selection of delicious dishes.",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=900&q=85"
  },
  {
    id: 5,
    name: "Crispy Mexican Burger",
    category: "GOURMET BURGER",
    price: 259,
    tag: "FAVOURITE",
    description: "A crispy veggie patty with fresh vegetables and a spicy Mexican sauce.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900&q=85"
  },
  {
    id: 6,
    name: "Chocolate Lava Cake",
    category: "SIGNATURE DESSERT",
    price: 199,
    tag: "SWEET SPECIAL",
    description: "A rich chocolate cake with a warm, soft chocolate centre.",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=900&q=85"
  },
  {
    id: 7,
    name: "Peri Peri French Fries",
    category: "CRISPY STARTER",
    price: 179,
    tag: "SPICY SPECIAL",
    description: "Golden crispy fries tossed with a delicious peri peri seasoning.",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=900&q=85"
  },
  {
    id: 8,
    name: "Malai Kofta Curry",
    category: "INDIAN MAIN COURSE",
    price: 329,
    tag: "CHEF'S SPECIAL",
    description: "Soft kofta dumplings served in a rich and creamy Indian gravy.",
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=900&q=85"
  },
  {
    id: 9,
    name: "Classic Margherita Pizza",
    category: "ITALIAN PIZZA",
    price: 299,
    tag: "CLASSIC FAVOURITE",
    description: "Classic pizza topped with fresh tomatoes, mozzarella and basil.",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=900&q=85"
  },
  {
    id: 10,
    name: "Sizzling Brownie",
    category: "HOT DESSERT",
    price: 249,
    tag: "MUST TRY",
    description: "Warm chocolate brownie served with a delicious dessert topping.",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=900&q=85"
  },
  {
    id: 11,
    name: "Mango Cheesecake",
    category: "SIGNATURE DESSERT",
    price: 229,
    tag: "SEASONAL SPECIAL",
    description: "Smooth and creamy cheesecake with a sweet mango topping.",
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=900&q=85"
  },
  {
    id: 12,
    name: "Veg Hakka Noodles",
    category: "CHINESE SPECIAL",
    price: 219,
    tag: "POPULAR",
    description: "Stir-fried noodles tossed with fresh vegetables and Chinese sauces.",
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=900&q=85"
  },
  {
    id: 13,
    name: "Strawberry Milkshake",
    category: "COLD BEVERAGE",
    price: 159,
    tag: "REFRESHING",
    description: "A chilled and creamy strawberry milkshake made with sweet strawberries.",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=900&q=85"
  },
  {
    id: 14,
    name: "Paneer Butter Masala",
    category: "INDIAN MAIN COURSE",
    price: 349,
    tag: "BESTSELLER",
    description: "Fresh paneer cooked in a rich tomato, butter and cream gravy.",
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=900&q=85"
  },
  {
    id: 15,
    name: "Royal Hyderabadi Veg Dum Biryani",
    category: "SIGNATURE BIRYANI",
    price: 329,
    tag: "CHEF'S SPECIAL",
    description: "Fragrant basmati rice layered with fresh vegetables, saffron and authentic Hyderabadi spices.",
    image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=900&q=85"
  },
  {
    id: 16,
    name: "Paneer Tikka Biryani",
    category: "PANEER SPECIAL BIRYANI",
    price: 349,
    tag: "BESTSELLER",
    description: "Aromatic basmati rice combined with smoky paneer tikka and traditional biryani masala.",
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=900&q=85"
  },
  {
    id: 17,
    name: "Gujarati Royal Thali",
    category: "GUJARATI THALI",
    price: 399,
    tag: "ROYAL CHOICE",
    description: "A traditional Gujarati feast with delicious curries, dal, kadhi, rotis, rice and accompaniments.",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=900&q=85"
  },
  {
    id: 18,
    name: "Punjabi Special Thali",
    category: "PUNJABI THALI",
    price: 449,
    tag: "POPULAR",
    description: "A rich Punjabi platter featuring paneer curry, dal makhani, naan, rice and tasty sides.",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900&q=85"
  },
  {
    id: 19,
    name: "Veg Dum Biryani",
    category: "INDIAN BIRYANI",
    price: 299,
    tag: "MUST TRY",
    description: "Slow-cooked basmati rice with fresh vegetables, herbs and aromatic Indian spices.",
    image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=900&q=85"
  }
];

/* =================================
   MENU COMPONENT
================================= */

function Menu() {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeDish = dishes[activeIndex];

  const nextDish = () => {
    setActiveIndex((prev) => (prev + 1) % dishes.length);
  };

  const prevDish = () => {
    setActiveIndex((prev) =>
      prev === 0 ? dishes.length - 1 : prev - 1
    );
  };

  const handleOrder = (dish) => {
    alert(`${dish.name} added to your order!`);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % dishes.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="rotunda-menu">

      {/* MAIN MENU SLIDER */}

      <section className="rotunda-hero">

        <div className="hero-overlay"></div>

        <div className="menu-heading">
          <span className="heading-small">
            AN EXPERIENCE OF FINE DINING
          </span>

          <h1>
            A world of <span>FLAVOUR</span>
          </h1>

          <p>
            Discover extraordinary dishes, crafted with passion
            and served with love.
          </p>
        </div>

        <div className="food-showcase">

          {/* LEFT DETAILS */}

          <div className="dish-details">

            <span className="dish-number">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(dishes.length).padStart(2, "0")}
            </span>

            <div className="dish-line"></div>

            <span className="dish-category">
              {activeDish.category}
            </span>

            <h2>{activeDish.name}</h2>

            <p className="dish-description">
              {activeDish.description}
            </p>

            <span className="dish-tag">
              ✦ {activeDish.tag}
            </span>

            <div className="dish-bottom">
              <h3>₹{activeDish.price}</h3>

              <button onClick={() => handleOrder(activeDish)}>
                ADD TO ORDER <span>↗</span>
              </button>
            </div>

          </div>

          {/* CENTER FOOD IMAGE */}

          <div className="platter-area">

            <div className="platter-glow"></div>

            <div className="platter">
              <div className="platter-inner">
                <img
                  key={activeDish.id}
                  src={activeDish.image}
                  alt={activeDish.name}
                  className="main-dish-image"
                />
              </div>
            </div>

            <div className="platter-stand"></div>
            <div className="platter-base"></div>

            <span className="floating-star star-one">✦</span>
            <span className="floating-star star-two">✧</span>

          </div>

          {/* RIGHT SIDE PREVIEWS */}

          <div className="dish-preview-list">

            {dishes.map((dish, index) => (
              <button
                key={dish.id}
                className={`preview-item ${
                  activeIndex === index ? "selected" : ""
                }`}
                onClick={() => setActiveIndex(index)}
                aria-label={`Show ${dish.name}`}
              >
                <img src={dish.image} alt={dish.name} />
              </button>
            ))}

          </div>

        </div>

        {/* SLIDER FOOTER */}

        <div className="slider-footer">

          <div className="slider-counter">
            <span>
              {String(activeIndex + 1).padStart(2, "0")}
            </span>

            <div className="progress-track">
              <div
                className="progress-fill"
                style={{
                  width: `${((activeIndex + 1) / dishes.length) * 100}%`
                }}
              ></div>
            </div>

            <span>
              {String(dishes.length).padStart(2, "0")}
            </span>
          </div>

          <div className="slider-controls">
            <button onClick={prevDish}>←</button>
            <button onClick={nextDish}>→</button>
          </div>

          <span className="slider-caption">
            DISCOVER OUR SIGNATURE COLLECTION
          </span>

        </div>

      </section>

      {/* =================================
          ALL MENU ITEMS BELOW SLIDER
      ================================= */}

      <section className="all-menu-section">

        <div className="all-menu-heading">
          <span>EXPLORE OUR COLLECTION</span>

          <h2>
            Our <strong>Delicious Menu</strong>
          </h2>

          <p>
            Discover our carefully prepared selection of signature dishes.
          </p>
        </div>

        <div className="menu-category-title">
          <h3>All Our Dishes</h3>
          <span>{dishes.length} Delicious Items</span>
        </div>

        <div className="all-menu-grid">

          {dishes.map((dish) => (
            <div className="menu-card" key={dish.id}>

              <div className="menu-card-image">
                <img src={dish.image} alt={dish.name} />

                <span className="menu-card-tag">
                  {dish.tag}
                </span>
              </div>

              <div className="menu-card-content">

                <span className="menu-card-category">
                  {dish.category}
                </span>

                <h3>{dish.name}</h3>

                <p>{dish.description}</p>

                <div className="menu-card-bottom">
                  <strong>₹{dish.price}</strong>

                  <button onClick={() => handleOrder(dish)}>
                    ADD +
                  </button>
                </div>

              </div>

            </div>
          ))}

=======
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
>>>>>>> fa03ab79bd59ac62f8ba3934b41a94155fd207f9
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
    reader.onerror = () => reject(new Error('Could not read selected file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file.'));
      img.onload = () => {
        const maxDim = 900;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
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
  const [customDishes, setCustomDishes] = useState(() => readStoredDishes());
  const [uploadOpen, setUploadOpen] = useState(false);

  const [dishCategory, setDishCategory] = useState(activeCategory);
  const [dishName, setDishName] = useState('');
  const [dishPrice, setDishPrice] = useState('');
  const [dishTag, setDishTag] = useState("Chef's Special");
  const [dishDesc, setDishDesc] = useState('');
  const [dishPhoto, setDishPhoto] = useState('');
  const [uploadError, setUploadError] = useState('');
  const [uploadSuccess, setUploadSuccess] = useState('');
  const fileInputRef = useRef(null);

  const [resDate, setResDate] = useState(new Date().toISOString().split('T')[0]);
  const [resTime, setResTime] = useState('19:30');
  const [resGuests, setResGuests] = useState('2');
  const [resSeating, setResSeating] = useState(t.menu.seatingOptions[0]);
  const [resName, setResName] = useState('');
  const [resRef, setResRef] = useState('');

  useEffect(() => {
    if (paramCategory && menuCategories.some((c) => c.id === paramCategory)) {
      setActiveCategory(paramCategory);
      setDishCategory(paramCategory);
    }
  }, [paramCategory]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(customDishes));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [customDishes]);

  const m = t.menu;
  const currentMenu =
    menuCategories.find((cat) => cat.id === activeCategory) || menuCategories[0];

  const categoryCustomItems = customDishes.filter(
    (item) => item.categoryId === activeCategory
  );
  const combinedItems = [...categoryCustomItems, ...currentMenu.items];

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
      setUploadError('Please select a valid image file (JPG, PNG, or WebP).');
      return;
    }
    try {
      const dataUrl = await resizeImageToDataUrl(file);
      setDishPhoto(dataUrl);
    } catch (err) {
      setUploadError(err.message || 'Unable to process image.');
    }
  };

  const handleUploadSubmit = (e) => {
    e.preventDefault();
    setUploadError('');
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
          'Freshly prepared kitchen specialty uploaded to the Elite Escape menu.',
      },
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
    if (fileInputRef.current) fileInputRef.current.value = '';
    setUploadSuccess('Dish photo uploaded and added to the menu!');
  };

  const handleRemoveCustom = (id) => {
    setCustomDishes((prev) => prev.filter((item) => item.id !== id));
  };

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

      <section id="menu" className="section bg-heritage-pattern">
        <div className="wrap">
          <div className="section-header-center">
            <span className="eyebrow">{m.tag}</span>
            <h2>{m.title}</h2>
            <div className="title-bar" />
            <p>{m.subtitle}</p>
          </div>

          <div className="menu-toolbar">
            <div className="menu-tabs" role="tablist" aria-label="Menu categories">
              {menuCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat.id}
                  className={`menu-tab ${activeCategory === cat.id ? 'active' : ''}`}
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
              {uploadOpen ? 'Close Photo Upload' : '+ Upload Menu Photo'}
            </button>
          </div>

          {uploadOpen && (
            <form className="menu-upload-panel" onSubmit={handleUploadSubmit}>
              <div className="menu-upload-header">
                <div>
                  <h3>Upload New Menu Photo</h3>
                  <p>
                    Add a dish photo from your phone, tablet, or desktop. Saved locally for instant preview.
                  </p>
                </div>
              </div>

              <div className="menu-upload-grid">
                <div className="menu-upload-dropzone">
                  <label htmlFor="dish-photo-input" className="dropzone-label">
                    {dishPhoto ? (
                      <img
                        src={dishPhoto}
                        alt="Uploaded dish preview"
                        className="dropzone-preview"
                      />
                    ) : (
                      <div className="dropzone-placeholder">
                        <span className="dropzone-icon" aria-hidden="true">📷</span>
                        <strong>Choose or Capture Dish Photo</strong>
                        <small>JPG, PNG or WebP from any device</small>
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
                    <label htmlFor="upload-cat">Category</label>
                    <select
                      id="upload-cat"
                      value={dishCategory}
                      onChange={(e) => setDishCategory(e.target.value)}
                    >
                      {menuCategories.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {cat[language]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-field">
                    <label htmlFor="upload-name">Dish Name</label>
                    <input
                      id="upload-name"
                      required
                      placeholder="e.g. Royal Dal Baati Platter"
                      value={dishName}
                      onChange={(e) => setDishName(e.target.value)}
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="upload-price">Price (₹)</label>
                    <input
                      id="upload-price"
                      type="number"
                      min="50"
                      required
                      placeholder="650"
                      value={dishPrice}
                      onChange={(e) => setDishPrice(e.target.value)}
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="upload-tag">Label / Tag</label>
                    <input
                      id="upload-tag"
                      placeholder="Chef's Special"
                      value={dishTag}
                      onChange={(e) => setDishTag(e.target.value)}
                    />
                  </div>

                  <div className="form-field full">
                    <label htmlFor="upload-desc">Short Description</label>
                    <textarea
                      id="upload-desc"
                      rows="2"
                      placeholder="Key ingredients and serving style..."
                      value={dishDesc}
                      onChange={(e) => setDishDesc(e.target.value)}
                    />
                  </div>

                  <div className="form-field full upload-submit-row">
                    <button type="submit" className="btn btn-espresso">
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
                  <span className="menu-tag">{item.tagEn}</span>
                </div>
                <div className="menu-item-body">
                  <div className="menu-item-head">
                    <h3>{item[language].name}</h3>
                    <span className="menu-price">₹{item.price}</span>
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
<<<<<<< HEAD
=======

          {!standalone && (
            <div style={{ marginTop: 32 }}>
              <Link className="btn" to="/menu#table-reservation">
                {m.reserveTitle} <span>↗</span>
              </Link>
            </div>
          )}
>>>>>>> 9d1ad56f748d7acfc912771f3724b691b951486d
>>>>>>> fa03ab79bd59ac62f8ba3934b41a94155fd207f9
        </div>

      </section>

<<<<<<< HEAD
    </div>
=======
      {standalone && (
        <section id="table-reservation" className="page-content section-white">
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
                      {n > 1 ? 's' : ''}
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
>>>>>>> 9d1ad56f748d7acfc912771f3724b691b951486d
  );
}
<<<<<<< HEAD
=======

export default Menu;
>>>>>>> fa03ab79bd59ac62f8ba3934b41a94155fd207f9
