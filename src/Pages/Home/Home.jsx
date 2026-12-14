import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import BookingBar from "../../Components/BookingBar/BookingBar";
import { images, menuCategories, rooms } from "../Data/siteData";
import Testimonial from "../Testimonial/Testimonial";

import "./Home.css";

const FALLBACK_MENU_CATEGORIES = [
  {
    id: "cold-hot",
    name: "Cold & Hot",
    image:
      "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=800&q=80",
    items: new Array(6).fill({}),
  },
  {
    id: "papad-fries",
    name: "Papad & Fries",
    image:
      "https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=800&q=80",
    items: new Array(5).fill({}),
  },
  {
    id: "chinese-soup",
    name: "Chinese Soup",
    image:
      "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=80",
    items: new Array(5).fill({}),
  },
  {
    id: "salad-raita",
    name: "Salad & Raita",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80",
    items: new Array(5).fill({}),
  },
  {
    id: "chinese-starter",
    name: "Chinese Starter",
    image:
      "https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?auto=format&fit=crop&w=800&q=80",
    items: new Array(8).fill({}),
  },
  {
    id: "tandoori-khajana",
    name: "Tandoori Khajana",
    image:
      "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=80",
    items: new Array(8).fill({}),
  },
  {
    id: "pasta",
    name: "Pasta",
    image:
      "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=800&q=80",
    items: new Array(7).fill({}),
  },
];

export default function Home({ t = {}, language = "en" }) {
  const [heroIndex, setHeroIndex] = useState(0);
  const [isMenuPaused, setIsMenuPaused] = useState(false);
  const [centerCardKey, setCenterCardKey] = useState(null);

  const menuTrackRef = useRef(null);
  const menuGroupRef = useRef(null);
  const previousTimeRef = useRef(0);

  const heroSlides = images?.heroSlides || [];
  const categories =
    Array.isArray(menuCategories) && menuCategories.length > 0
      ? menuCategories
      : FALLBACK_MENU_CATEGORIES;
  const featuredRooms = (rooms || []).slice(0, 3);

  // Get localized text safely
  const getText = (value, fallback = "") => {
    if (typeof value === "string") return value;

    if (value && typeof value === "object") {
      return (
        value[language] ||
        value.en ||
        value.hi ||
        fallback
      );
    }

    return fallback;
  };

  // Hero automatic slider
  useEffect(() => {
    if (heroSlides.length <= 1) return;

    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroSlides.length);
    }, 6500);

    return () => clearInterval(timer);
  }, [heroSlides.length]);

  // Continuous automatic menu scrolling + center card detection
  useEffect(() => {
    const track = menuTrackRef.current;
    const firstGroup = menuGroupRef.current;

    if (!track || !firstGroup || categories.length === 0) return;

    const updateCenterCard = () => {
      const trackRect = track.getBoundingClientRect();
      const trackCenterX = trackRect.left + trackRect.width / 2;
      const allCards = track.querySelectorAll(".home-menu-card");

      let closestCard = null;
      let minDistance = Infinity;

      allCards.forEach((cardEl) => {
        const rect = cardEl.getBoundingClientRect();
        const cardCenterX = rect.left + rect.width / 2;
        const dist = Math.abs(trackCenterX - cardCenterX);
        if (dist < minDistance) {
          minDistance = dist;
          closestCard = cardEl;
        }
      });

      if (closestCard) {
        const nextKey = closestCard.getAttribute("data-card-key");
        setCenterCardKey((prev) => (prev === nextKey ? prev : nextKey));
      }
    };

    updateCenterCard();

    if (isMenuPaused) {
      previousTimeRef.current = 0;
      return;
    }

    let frameId;

    const animateScroll = (time) => {
      if (!previousTimeRef.current) {
        previousTimeRef.current = time;
      }

      const delta = Math.min(time - previousTimeRef.current, 40);
      previousTimeRef.current = time;

      // Scroll speed in pixels per second
      const speed = 35;
      track.scrollLeft += (speed * delta) / 1000;

      // Restart after the first complete category group
      const groupWidth = firstGroup.offsetWidth;
      if (groupWidth > 0 && track.scrollLeft >= groupWidth) {
        track.scrollLeft -= groupWidth;
      }

      updateCenterCard();
      frameId = requestAnimationFrame(animateScroll);
    };

    frameId = requestAnimationFrame(animateScroll);

    return () => {
      cancelAnimationFrame(frameId);
      previousTimeRef.current = 0;
    };
  }, [categories.length, isMenuPaused]);

  // Category name
  const getCategoryName = (category) => {
    return (
      getText(category?.[language]) ||
      getText(category?.en) ||
      category?.name ||
      "Our Menu"
    );
  };

  // Category image
  const getCategoryImage = (category) => {
    const firstItem = category?.items?.[0];

    return (
      category?.image ||
      category?.photo ||
      firstItem?.photo ||
      firstItem?.image ||
      (typeof images?.menu === "string" ? images.menu : "") ||
      ""
    );
  };

  // Fallback image if category image fails
  const handleCategoryImageError = (event, category) => {
    const firstItem = category?.items?.[0];

    const fallback =
      firstItem?.photo ||
      firstItem?.image ||
      "";

    if (fallback && event.currentTarget.src !== fallback) {
      event.currentTarget.src = fallback;
    } else {
      event.currentTarget.style.visibility = "hidden";
    }
  };

  // Room details
  const getRoomDetails = (room) => {
    const details =
      room?.[language] ||
      room?.en ||
      room?.hi ||
      {};

    return {
      name: details.name || room?.name || "Luxury Room",
      description:
        details.shortDesc ||
        details.description ||
        "Enjoy a comfortable and relaxing stay.",
      view: details.view || "",
    };
  };

  // Hero slide
  const currentHero = heroSlides[heroIndex];

  const heroImage =
    typeof currentHero === "string"
      ? currentHero
      : currentHero?.image || currentHero?.url || "";

  const heroTitle =
    currentHero?.[language]?.title ||
    currentHero?.title ||
    t?.hero?.title ||
    "Experience Luxury & Comfort";

  const heroSubtitle =
    currentHero?.[language]?.subtitle ||
    currentHero?.subtitle ||
    t?.hero?.subtitle ||
    "Your perfect destination for relaxation and memorable dining.";

  // Render menu cards
  const renderMenuCards = (copy = "first") =>
    categories.map((category, index) => {
      const categoryName = getCategoryName(category);
      const cardKey = `${copy}-${category.id || categoryName}-${index}`;
      const isCenter = centerCardKey === cardKey;

      return (
        <div
          className={`home-menu-card ${isCenter ? "is-center" : "is-side"}`}
          data-card-key={cardKey}
          key={cardKey}
        >
          <Link
            to="/menu"
            state={{ selectedCategory: categoryName }}
            className="home-menu-card-link"
          >
            <div className="home-menu-image">
              {getCategoryImage(category) ? (
                <img
                  src={getCategoryImage(category)}
                  alt={categoryName}
                  loading="lazy"
                  onError={(event) =>
                    handleCategoryImageError(event, category)
                  }
                />
              ) : (
                <div className="home-menu-image-placeholder">
                  Elite Escape
                </div>
              )}

              <div className="home-menu-card-caption">
                <h3>{categoryName}</h3>
                <p>{category.items?.length || 0} Delicious Items</p>
              </div>
            </div>
          </Link>
        </div>
      );
    });

  return (
    <main className="home-page">
      {/* HERO SECTION */}
      <section className="home-hero">
        {heroImage && (
          <div
            className="home-hero-bg"
            style={{ backgroundImage: `url("${heroImage}")` }}
          />
        )}

        <div className="home-hero-overlay" />

        <div className="home-hero-content">
          <span className="home-hero-label">
            WELCOME TO ELITE ESCAPE
          </span>

          <h1>{heroTitle}</h1>

          <p>{heroSubtitle}</p>

          <div className="home-hero-buttons">
            <Link to="/rooms" className="home-btn home-btn-primary">
              Explore Rooms
            </Link>

            <Link to="/menu" className="home-btn home-btn-outline">
              Explore Menu
            </Link>
          </div>
        </div>

        {heroSlides.length > 1 && (
          <div className="home-hero-dots">
            {heroSlides.map((slide, index) => (
              <button
                key={index}
                type="button"
                className={heroIndex === index ? "active" : ""}
                onClick={() => setHeroIndex(index)}
                aria-label={`Show slide ${index + 1}`}
              />
            ))}
          </div>
        )}
      </section>

      {/* BOOKING BAR */}
      <section className="home-booking-section">
        <BookingBar
          t={t?.booking || t || {}}
          language={language}
        />
      </section>

      {/* HIGHLIGHTS */}
      <section className="home-highlights section-padding">
        <div className="home-section-heading">
          <span>WHY ELITE ESCAPE</span>

          <h2>A Perfect Blend of Comfort & Luxury</h2>

          <p>
            Experience hospitality, delicious food and relaxing stays
            at Elite Escape.
          </p>
        </div>

        <div className="home-highlights-grid">
          <div className="highlight-card">
            <div className="highlight-icon">✦</div>
            <h3>Luxury Rooms</h3>
            <p>
              Relax in beautifully designed rooms with comfortable
              interiors and a peaceful atmosphere.
            </p>
          </div>

          <div className="highlight-card">
            <div className="highlight-icon">♨</div>
            <h3>Delicious Food</h3>
            <p>
              Enjoy a variety of delicious dishes prepared with
              fresh ingredients and care.
            </p>
          </div>

          <div className="highlight-card">
            <div className="highlight-icon">✧</div>
            <h3>Best Hospitality</h3>
            <p>
              Our team focuses on making every guest feel welcome
              and comfortable.
            </p>
          </div>
        </div>
      </section>

      {/* OUR MENU SPECIALTIES CAROUSEL */}
      <section className="home-menu-section">
        <div className="home-section-heading home-menu-specialties-heading">
          <h2>Our Menu Specialties</h2>
          <span className="home-menu-gold-line"></span>
        </div>

        <div
          className="home-menu-track"
          ref={menuTrackRef}
          onMouseEnter={() => setIsMenuPaused(true)}
          onMouseLeave={() => setIsMenuPaused(false)}
          onTouchStart={() => setIsMenuPaused(true)}
          onTouchEnd={() => setIsMenuPaused(false)}
        >
          <div
            className="home-menu-group"
            ref={menuGroupRef}
          >
            {renderMenuCards("first")}
          </div>

          <div
            className="home-menu-group"
            aria-hidden="true"
          >
            {renderMenuCards("second")}
          </div>
        </div>

        <div className="home-menu-button">
          <Link to="/menu" className="home-btn home-btn-primary">
            View Complete Menu
          </Link>
        </div>
      </section>

      {/* EXPERIENCE SECTION */}
      <section className="home-experience section-padding">
        <div className="home-experience-grid">
          <div className="home-experience-image">
            <img
              src={
                images?.experience ||
                images?.about ||
                images?.dining ||
                ""
              }
              alt="Elite Escape Experience"
              loading="lazy"
            />
          </div>

          <div className="home-experience-content">
            <span>THE ELITE EXPERIENCE</span>

            <h2>Experience Something Special</h2>

            <p>
              At Elite Escape, we believe every stay and every meal
              should be memorable. Enjoy a welcoming atmosphere,
              comfortable accommodation and delicious food.
            </p>

            <p>
              Whether you are visiting for a relaxing stay or a
              wonderful dining experience, we are here to make
              your time special.
            </p>

            <Link to="/about" className="home-btn home-btn-primary">
              Discover More
            </Link>
          </div>
        </div>
      </section>

      {/* ROOMS SECTION */}
      <section className="home-rooms-section section-padding">
        <div className="home-section-heading">
          <span>STAY WITH US</span>

          <h2>Our Comfortable Rooms</h2>

          <p>
            Find your perfect space to relax and enjoy.
          </p>
        </div>

        <div className="home-rooms-grid">
          {featuredRooms.map((room) => {
            const details = getRoomDetails(room);

            return (
              <div className="home-room-card" key={room.id}>
                <div className="home-room-image">
                  <img
                    src={room.image}
                    alt={details.name}
                    loading="lazy"
                  />
                </div>

                <div className="home-room-content">
                  <h3>{details.name}</h3>

                  <p>{details.description}</p>

                  {details.view && (
                    <span className="home-room-view">
                      {details.view}
                    </span>
                  )}

                  <div className="home-room-info">
                    {room.size && (
                      <span>{room.size}</span>
                    )}

                    {room.price && (
                      <strong>
                        ₹{room.price}
                        <small> / night</small>
                      </strong>
                    )}
                  </div>

                  <Link to="/rooms" className="home-room-button">
                    View Room →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        <div className="home-rooms-button">
          <Link to="/rooms" className="home-btn home-btn-primary">
            View All Rooms
          </Link>
        </div>
      </section>

      {/* TESTIMONIAL SECTION */}
      <section className="home-testimonial-section">
        <div className="home-section-heading">
          <span>GUEST EXPERIENCES</span>

          <h2>What Our Guests Say</h2>

          <p>
            We value every guest and every experience.
          </p>
        </div>

        <Testimonial t={t} language={language} />
      </section>

      {/* FINAL CTA SECTION */}
      <section className="home-cta-section">
        <div className="home-cta-content">
          <span>YOUR EXPERIENCE STARTS HERE</span>

          <h2>Make Your Stay Memorable</h2>

          <p>
            Visit Elite Escape for a comfortable stay and
            a wonderful dining experience.
          </p>

          <div className="home-cta-buttons">
            <Link to="/contact" className="home-btn home-btn-primary">
              Contact Us
            </Link>

            <Link to="/rooms" className="home-btn home-btn-outline">
              Book Your Stay
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}