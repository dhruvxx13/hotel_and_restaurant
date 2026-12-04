import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

import {
  ArrowRight,
  MapPin,
  Utensils,
  BedDouble,
  Wifi,
  Car,
  Coffee,
  Star,
  CheckCircle,
} from "lucide-react";

import { roomsData, testimonialsData } from "../Data/siteData";
import "./Home.css";

// FOOD DATA
const foodImages = [
  {
    name: "Royal Punjabi Thali",
    category: "SIGNATURE DISH",
    image:
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=85",
    description: "A delicious traditional Indian dining experience.",
  },
  {
    name: "Indian Cuisine",
    category: "AUTHENTIC FLAVOURS",
    image:
      "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=900&q=85",
    description: "Discover the rich taste of Indian food.",
  },
  {
    name: "Fine Dining",
    category: "RESTAURANT SPECIAL",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=85",
    description: "Enjoy wonderful moments with great food.",
  },
];

// LIVE ANIMATED HOTEL MOTION BACKDROP (60fps Canvas Fallback)
function HotelMotionCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let start = performance.now();

    const particles = Array.from({ length: 42 }, (_, i) => ({
      xSeed: ((i * 73) % 100) / 100,
      ySeed: ((i * 41) % 100) / 100,
      radius: 1.1 + (i % 3) * 0.85,
      speed: 0.015 + (i % 5) * 0.006,
      drift: (i % 2 === 0 ? 1 : -1) * (6 + (i % 4) * 4),
      alpha: 0.18 + (i % 4) * 0.12,
    }));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const drawScene = (now) => {
      const t = (now - start) * 0.001;
      const panX = Math.sin(t * 0.22) * 18;
      const panY = Math.cos(t * 0.17) * 10;

      ctx.clearRect(0, 0, width, height);

      const skyGrad = ctx.createLinearGradient(0, 0, width, height);
      skyGrad.addColorStop(0, "#140f0c");
      skyGrad.addColorStop(0.55, "#2b1f17");
      skyGrad.addColorStop(1, "#4a3829");
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, width, height);

      const glowX = width * 0.68 + panX;
      const glowY = height * 0.34 + panY;
      const warmGlow = ctx.createRadialGradient(
        glowX,
        glowY,
        10,
        glowX,
        glowY,
        Math.max(width, height) * 0.45
      );
      warmGlow.addColorStop(0, "rgba(224, 162, 74, 0.28)");
      warmGlow.addColorStop(0.5, "rgba(228, 87, 46, 0.1)");
      warmGlow.addColorStop(1, "rgba(10, 7, 5, 0)");
      ctx.fillStyle = warmGlow;
      ctx.fillRect(0, 0, width, height);

      const horizonY = height * 0.62;
      ctx.save();
      ctx.translate(panX * 0.5, panY * 0.35);

      const archCount = 4;
      const pavilionW = Math.min(width * 0.52, 680);
      const pavilionX = width * 0.44;
      const archSpan = pavilionW / archCount;

      ctx.fillStyle = "#18110d";
      ctx.fillRect(pavilionX, horizonY - 150, pavilionW, 150);

      ctx.fillStyle = "#2b1e16";
      ctx.fillRect(pavilionX - 18, horizonY - 166, pavilionW + 36, 18);

      for (let i = 0; i < archCount; i++) {
        const ax = pavilionX + i * archSpan + archSpan * 0.16;
        const aw = archSpan * 0.68;
        const ay = horizonY - 118;

        const lanternPulse = 0.72 + 0.16 * Math.sin(t * 1.6 + i * 1.1);
        const archGrad = ctx.createLinearGradient(0, ay, 0, horizonY);
        archGrad.addColorStop(0, `rgba(244, 194, 114, ${0.42 * lanternPulse})`);
        archGrad.addColorStop(1, `rgba(228, 120, 52, ${0.14 * lanternPulse})`);

        ctx.fillStyle = archGrad;
        ctx.beginPath();
        ctx.moveTo(ax, horizonY);
        ctx.lineTo(ax, ay + aw * 0.45);
        ctx.arc(ax + aw / 2, ay + aw * 0.45, aw / 2, Math.PI, 0, false);
        ctx.lineTo(ax + aw, horizonY);
        ctx.closePath();
        ctx.fill();

        const lx = ax + aw / 2;
        const ly = ay + 34 + Math.sin(t * 1.4 + i) * 3;
        ctx.strokeStyle = "rgba(244, 234, 216, 0.35)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(lx, ay);
        ctx.lineTo(lx, ly - 5);
        ctx.stroke();

        ctx.fillStyle = `rgba(255, 214, 138, ${0.9 * lanternPulse})`;
        ctx.beginPath();
        ctx.arc(lx, ly, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      const poolGrad = ctx.createLinearGradient(0, horizonY, 0, height);
      poolGrad.addColorStop(0, "#1d1510");
      poolGrad.addColorStop(0.35, "#14100d");
      poolGrad.addColorStop(1, "#090705");
      ctx.fillStyle = poolGrad;
      ctx.fillRect(0, horizonY, width, height - horizonY);

      ctx.strokeStyle = "rgba(224, 162, 74, 0.14)";
      ctx.lineWidth = 1.2;
      for (let r = 0; r < 9; r++) {
        const ry = horizonY + 18 + r * ((height - horizonY - 24) / 9);
        const rx =
          width * 0.48 +
          Math.sin(t * 1.2 + r * 0.75) * 28 +
          panX * 0.4;
        const rw = 70 + r * 24 + Math.cos(t + r) * 14;
        ctx.beginPath();
        ctx.moveTo(rx - rw * 0.5, ry);
        ctx.quadraticCurveTo(
          rx,
          ry + Math.sin(t * 2.4 + r) * 3.5,
          rx + rw * 0.5,
          ry
        );
        ctx.stroke();
      }

      for (const p of particles) {
        const px =
          ((p.xSeed * width +
            Math.sin(t * 0.45 + p.xSeed * 12) * p.drift +
            panX * 0.6) %
            width +
            width) %
          width;
        const py =
          height -
          (((p.ySeed * height + t * p.speed * height) % height + height) %
            height);

        ctx.fillStyle = `rgba(244, 200, 122, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(px, py, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(drawScene);
      }
    };

    rafId = window.requestAnimationFrame(drawScene);

    return () => {
      window.removeEventListener("resize", resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="elite-hero-motion-canvas"
      aria-hidden="true"
    />
  );
}

export default function HomePage() {
  const roomList = roomsData.slice(0, 3);

  // Testimonials State
  const [reviews, setReviews] = useState(testimonialsData || []);
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [quote, setQuote] = useState("");

  const handleAddReview = (e) => {
    e.preventDefault();
    if (!name.trim() || !city.trim() || !quote.trim()) return;

    setReviews([
      { name, city, tag: "Verified Guest", quote },
      ...reviews,
    ]);
    setName("");
    setCity("");
    setQuote("");
  };

  return (
    <div className="elite-home">
      {/* Zoom-Out to Zoom-In Video Background Animation */}
      <style>{`
        .elite-hero {
          position: relative;
          overflow: hidden;
        }
        .elite-hero-video {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          z-index: 1;
          transform-origin: center center;
          will-change: transform;
          animation: heroZoomOutIn 12s ease-in-out infinite;
        }
        @keyframes heroZoomOutIn {
          0% {
            transform: scale(1.25);
          }
          50% {
            transform: scale(1);
          }
          100% {
            transform: scale(1.25);
          }
        }
        .elite-hero-overlay {
          z-index: 2;
        }
        .elite-hero-content {
          position: relative;
          z-index: 3;
        }
      `}</style>

      {/* =====================================
1. HERO SECTION WITH VIDEO & ZOOM MOTION
      ===================================== */}
      <section className="elite-hero">
        <HotelMotionCanvas />

        <video
          className="elite-hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          <source src="/videos/hotel-hero.mp4" type="video/mp4" />
        </video>

        <div className="elite-hero-overlay"></div>

        <div className="elite-hero-content">
          <span className="elite-eyebrow">WELCOME TO ELITE ESCAPE</span>

          <h1>
            Experience Luxury.
            <br />
            <span>Discover Comfort.</span>
          </h1>

          <p>
            Experience exceptional hospitality, beautiful rooms and
            unforgettable dining moments.
          </p>

          <div className="elite-hero-buttons">
            <Link to="/rooms" className="elite-btn-gold">
              EXPLORE OUR ROOMS
              <ArrowRight size={17} />
            </Link>

            <Link to="/menu" className="elite-btn-outline">
              EXPLORE MENU
            </Link>
          </div>

          <div className="elite-hero-bottom">
            <span>PREMIUM HOSPITALITY</span>
            <span>✦</span>
            <span>FINE DINING</span>
            <span>✦</span>
            <span>ROYAL COMFORT</span>
          </div>
        </div>
      </section>

      {/* =====================================
2. INTRODUCTION / LOCATION
      ===================================== */}
      <section className="elite-intro section-padding">
        <div className="elite-container">
          <div className="elite-section-heading">
            <span>THE ART OF HOSPITALITY</span>
            <h2>
              A Destination for
              <br />
              <i>Beautiful Experiences</i>
            </h2>
          </div>

          <p className="elite-intro-description">
            Welcome to Elite Escape — Hotel &amp; Restaurant. Discover a perfect
            combination of comfort, elegance, delicious food and memorable
            hospitality. Every detail is designed to make your experience
            special.
          </p>

          <Link to="/about" className="elite-text-link">
            DISCOVER OUR STORY
            <ArrowRight size={17} />
          </Link>

          <div className="elite-feature-grid">
            <div className="elite-feature">
              <MapPin size={30} />
              <h3>Prime Location</h3>
              <p>
                Convenient location with easy access to nearby destinations and
                attractions.
              </p>
            </div>

            <div className="elite-feature">
              <Utensils size={30} />
              <h3>Multi-Cuisine Restaurant</h3>
              <p>
                Enjoy delicious food and a wonderful dining experience with
                family and friends.
              </p>
            </div>

            <div className="elite-feature">
              <BedDouble size={30} />
              <h3>Luxury Rooms</h3>
              <p>
                Beautifully designed rooms with modern comfort and relaxing
                interiors.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================
3. RESTAURANT EXPERIENCE
      ===================================== */}
      <section className="elite-restaurant section-padding">
        <div className="elite-container elite-split">
          <div className="elite-restaurant-image">
            <img
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=85"
              alt="Luxury restaurant interior"
            />
            <div className="elite-image-label">
              <span>ELITE ESCAPE</span>
              <strong>Fine Dining Experience</strong>
            </div>
          </div>

          <div className="elite-restaurant-content">
            <span className="elite-gold-label">CULINARY EXCELLENCE</span>

            <h2>
              The Art of
              <br />
              <i>Exceptional Dining</i>
            </h2>

            <p>
              Experience an unforgettable culinary journey. From authentic
              Indian flavours to delicious multi-cuisine specialties, every meal
              is prepared to make your dining experience special.
            </p>

            <ul className="elite-check-list">
              <li>
                <CheckCircle size={17} />
                Delicious Multi-Cuisine Food
              </li>
              <li>
                <CheckCircle size={17} />
                Elegant Dining Atmosphere
              </li>
              <li>
                <CheckCircle size={17} />
                Memorable Family Dining
              </li>
            </ul>

            <Link to="/menu" className="elite-btn-dark">
              EXPLORE OUR MENU
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================
4. MENU SPECIALTIES
      ===================================== */}
      <section className="elite-food section-padding">
        <div className="elite-container">
          <div className="elite-section-heading center-heading">
            <span>OUR SIGNATURE COLLECTION</span>
            <h2>
              Discover Our
              <br />
              <i>Menu Specialties</i>
            </h2>
            <p>
              A wonderful selection of delicious dishes made for every occasion.
            </p>
          </div>

          <div className="elite-food-grid">
            {foodImages.map((food) => (
              <div className="elite-food-card" key={food.name}>
                <div className="elite-food-image">
                  <img src={food.image} alt={food.name} />
                  <span>{food.category}</span>
                </div>

                <div className="elite-food-info">
                  <h3>{food.name}</h3>
                  <p>{food.description}</p>
                  <Link to="/menu">
                    VIEW MENU
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================
5. HOTEL FACILITIES
      ===================================== */}
      <section className="elite-facilities section-padding">
        <div className="elite-container">
          <div className="elite-section-heading">
            <span>COMFORT IN EVERY DETAIL</span>
            <h2>
              Facilities &amp;
              <br />
              <i>Experiences</i>
            </h2>
          </div>

          <div className="elite-facility-grid">
            <div className="elite-facility">
              <Wifi size={30} />
              <h3>Free Wi-Fi</h3>
              <p>Stay connected throughout your visit.</p>
            </div>

            <div className="elite-facility">
              <Car size={30} />
              <h3>Parking</h3>
              <p>Convenient parking for your vehicle.</p>
            </div>

            <div className="elite-facility">
              <Coffee size={30} />
              <h3>Dining</h3>
              <p>Enjoy wonderful food and hospitality.</p>
            </div>

            <div className="elite-facility">
              <BedDouble size={30} />
              <h3>Comfortable Stay</h3>
              <p>Relax in beautifully designed rooms.</p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================
6. PREMIUM ROOMS
      ===================================== */}
      <section className="elite-rooms section-padding">
        <div className="elite-container">
          <div className="elite-room-heading">
            <div className="elite-section-heading">
              <span>STAY IN STYLE</span>
              <h2>
                Premium
                <br />
                <i>Luxury Rooms</i>
              </h2>
            </div>

            <Link to="/rooms" className="elite-text-link">
              VIEW ALL ROOMS
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="elite-room-grid">
            {roomList.map((room, index) => (
              <div className="elite-room-card" key={room.id || index}>
                <div className="elite-room-image">
                  <img src={room.img} alt={room.name} />
                  <span className="elite-room-number">0{index + 1}</span>
                </div>

                <div className="elite-room-info">
                  <span>ELITE ESCAPE COLLECTION</span>
                  <h3>{room.name}</h3>
                  <div className="elite-room-bottom">
                    <p>
                      From <strong>{room.price}</strong> / night
                    </p>
                    <Link to="/rooms" aria-label={`View ${room.name}`}>
                      <ArrowRight size={20} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================
7. EXPERIENCE BANNER
      ===================================== */}
      <section className="elite-experience">
        <div className="elite-experience-overlay"></div>
        <div className="elite-experience-content">
          <span>YOUR EXPERIENCE BEGINS HERE</span>
          <h2>
            Make Every Moment
            <br />
            <i>Extraordinary</i>
          </h2>
          <p>
            Escape the ordinary. Enjoy luxury, comfort and unforgettable
            hospitality.
          </p>
          <Link to="/contact" className="elite-btn-gold">
            BOOK YOUR EXPERIENCE
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      {/* =====================================
8. GALLERY PREVIEW
      ===================================== */}
      <section className="elite-gallery section-padding">
        <div className="elite-container">
          <div className="elite-section-heading center-heading">
            <span>CAPTURE THE MOMENTS</span>
            <h2>
              Explore Our
              <br />
              <i>Gallery</i>
            </h2>
          </div>

          <div className="elite-gallery-grid">
            <img
              src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=900&q=85"
              alt="Luxury hotel bedroom"
            />
            <img
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=85"
              alt="Restaurant"
            />
            <img
              src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=900&q=85"
              alt="Hotel exterior"
            />
            <img
              src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=85"
              alt="Fine dining"
            />
          </div>

          <div className="elite-gallery-link">
            <Link to="/gallery" className="elite-text-link">
              VIEW FULL GALLERY
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================
9. GUEST REVIEWS & TESTIMONIALS
      ===================================== */}
      <section className="elite-testimonial section-padding">
        <div className="elite-container">
          <div className="elite-section-heading center-heading">
            <span>GUEST EXPERIENCES</span>
            <h2>
              Moments That
              <br />
              <i>Matter</i>
            </h2>
          </div>

          {/* Reviews Grid */}
          <div className="elite-reviews-grid">
            {reviews.map((r, i) => (
              <div key={i} className="elite-review-card">
                <div className="elite-stars">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} size={18} fill="currentColor" />
                  ))}
                </div>

                <span className="elite-review-tag">{r.tag}</span>

                <p className="elite-review-quote">“{r.quote}”</p>

                <div className="elite-review-author">
                  <strong>{r.name}</strong> — <span>{r.city}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Add Review Form */}
          <form onSubmit={handleAddReview} className="elite-review-form">
            <h3>Share Your Elite Escape Experience</h3>
            <div className="elite-form-row">
              <input
                type="text"
                required
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="elite-input"
              />
              <input
                type="text"
                required
                placeholder="City"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="elite-input"
              />
            </div>

            <textarea
              rows="3"
              required
              placeholder="Write your review..."
              value={quote}
              onChange={(e) => setQuote(e.target.value)}
              className="elite-input"
            />

            <button type="submit" className="elite-btn-dark">
              PUBLISH REVIEW
              <ArrowRight size={17} />
            </button>
          </form>
        </div>
      </section>

      {/* =====================================
10. BOOKING CTA
      ===================================== */}
      <section className="elite-booking">
        <div className="elite-container elite-booking-inner">
          <div>
            <span>PLAN YOUR NEXT EXPERIENCE</span>
            <h2>
              Ready for a
              <i> Royal Escape?</i>
            </h2>
          </div>

          <Link to="/contact" className="elite-btn-dark">
            BOOK NOW
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}