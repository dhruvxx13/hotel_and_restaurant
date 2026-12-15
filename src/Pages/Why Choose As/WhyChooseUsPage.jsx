import React, { useState } from "react";
import { Link } from "react-router-dom";
import PageHero from "../../Components/PageHero/PageHero";
<<<<<<< HEAD
import { images } from "../Data/siteData";
import "./WhyChooseUsPage.css";

const defaultItems = [
  {
    num: "01",
    icon: "✧",
    title: "Luxury Accommodation",
    desc: "Relax in beautifully designed rooms with elegant interiors, comfortable bedding and modern amenities.",
    detail: "COMFORT & ELEGANCE"
  },
  {
    num: "02",
    icon: "◇",
    title: "Warm Hospitality",
    desc: "Experience friendly service, personal attention and a welcoming atmosphere throughout your visit.",
    detail: "PERSONAL ATTENTION"
  },
  {
    num: "03",
    icon: "✦",
    title: "Exceptional Dining",
    desc: "Enjoy delicious food prepared with quality ingredients, delightful flavours and beautiful presentation.",
    detail: "TASTE & QUALITY"
  },
  {
    num: "04",
    icon: "♧",
    title: "Modern Facilities",
    desc: "Enjoy convenient facilities and thoughtfully designed spaces that make every visit comfortable.",
    detail: "MODERN AMENITIES"
  },
  {
    num: "05",
    icon: "☆",
    title: "Beautiful Interiors",
    desc: "Discover elegant interiors and welcoming spaces created to make you feel relaxed and comfortable.",
    detail: "STYLE & DESIGN"
  },
  {
    num: "06",
    icon: "❖",
    title: "Perfect Celebrations",
    desc: "Make family gatherings and special occasions more memorable in our welcoming surroundings.",
    detail: "SPECIAL MOMENTS"
  },
  {
    num: "07",
    icon: "♢",
    title: "Quality & Cleanliness",
    desc: "We value clean surroundings, well-maintained spaces and attention to every little detail.",
    detail: "CARE & HYGIENE"
  },
  {
    num: "08",
    icon: "✺",
    title: "Memorable Experiences",
    desc: "From relaxing stays to delightful dining, every visit is an opportunity to create beautiful memories.",
    detail: "EVERY VISIT MATTERS"
  }
];

export default function WhyChooseUs({ t, standalone = false }) {
=======
import "./WhyChooseUsPage.css";

const DEFAULT_HIGHLIGHTS = [
  {
    number: "01",
    title: "Thoughtful Service",
    desc: "Care in every detail",
    icon: "✧",
  },
  {
    number: "02",
    title: "Elegant Spaces",
    desc: "Comfort with style",
    icon: "◇",
  },
  {
    number: "03",
    title: "Quality Dining",
    desc: "Flavours to remember",
    icon: "✦",
  },
  {
    number: "04",
    title: "Special Moments",
    desc: "Memories that last",
    icon: "☆",
  },
];

const DEFAULT_FEATURES = [
  {
    num: "01",
    detail: "THE ELITE EXPERIENCE",
    title: "Premium Comfort",
    desc: "Relax in thoughtfully designed spaces with comfort and peaceful surroundings.",
    icon: "✧",
  },
  {
    num: "02",
    detail: "THE ELITE EXPERIENCE",
    title: "Warm Hospitality",
    desc: "Friendly service and personal attention make every guest feel welcome.",
    icon: "◇",
  },
  {
    num: "03",
    detail: "THE ELITE EXPERIENCE",
    title: "Quality Dining",
    desc: "Enjoy delicious flavours, freshly prepared food and a delightful dining experience.",
    icon: "✦",
  },
  {
    num: "04",
    detail: "THE ELITE EXPERIENCE",
    title: "Clean & Safe",
    desc: "Clean and welcoming spaces help you enjoy a comfortable and worry-free stay.",
    icon: "☆",
  },
  {
    num: "05",
    detail: "THE ELITE EXPERIENCE",
    title: "Thoughtful Details",
    desc: "Every little detail is carefully considered to make your visit special.",
    icon: "✧",
  },
  {
    num: "06",
    detail: "THE ELITE EXPERIENCE",
    title: "Guest Assistance",
    desc: "Our helpful team is always ready to make your experience smooth and easy.",
    icon: "◇",
  },
  {
    num: "07",
    detail: "THE ELITE EXPERIENCE",
    title: "Serene Ambience",
    desc: "A calm escape from everyday rush with soothing interiors and warm tones.",
    icon: "✦",
  },
  {
    num: "08",
    detail: "THE ELITE EXPERIENCE",
    title: "Memorable Stays",
    desc: "Every visit is crafted to leave lasting impressions for families, couples, and guests.",
    icon: "☆",
  },
];

export default function WhyChooseUsPage({ t = {}, standalone = false }) {
>>>>>>> 489ef085d6584801052c1a9d1f3926f06c22333b
  const [activeCard, setActiveCard] = useState(null);

  const w = t?.whyChooseUs || {};
  const highlights =
    Array.isArray(w.highlights) && w.highlights.length > 0
      ? w.highlights
      : DEFAULT_HIGHLIGHTS;
  const items =
    Array.isArray(w.items) && w.items.length > 0
      ? w.items
      : DEFAULT_FEATURES;

<<<<<<< HEAD
  const highlights = [
    { number: "01", title: "Thoughtful Service", desc: "Care in every detail", icon: "✧" },
    { number: "02", title: "Elegant Spaces", desc: "Comfort with style", icon: "◇" },
    { number: "03", title: "Quality Dining", desc: "Flavours to remember", icon: "✦" },
    { number: "04", title: "Special Moments", desc: "Memories that last", icon: "☆" }
  ];

  return (
    <>
      {standalone && (
        <PageHero
          tag={w.tag || "WHY CHOOSE US"}
          title={w.title || "The Elite Escape Experience"}
          subtitle={
            w.subtitle ||
            "Discover the difference of comfort, care and warm hospitality."
          }
          image={images.lounge}
        />
      )}

      <section id="why-choose-us" className="section why-section">
        <div className="wrap">

          {/* TOP INTRODUCTION (ROYAL CREST + EDITORIAL QUOTE) */}
=======
  return (
    <main className="why-page">
      {standalone && (
        <PageHero
          tag={w.tag || "THE ELITE DIFFERENCE"}
          title={w.heroTitle || "Why Choose Elite Escape?"}
          subtitle={
            w.heroSubtitle ||
            "Comfort, care, fine dining and thoughtful hospitality crafted for every guest."
          }
          image="https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&fm=webp&q=75"
        />
      )}

      <section className="why-section" id="why-choose-us">
        <div className="wrap">
          {/* TOP INTRODUCTION: CREST CARD + QUOTE BOX */}
>>>>>>> 489ef085d6584801052c1a9d1f3926f06c22333b
          <div className="why-heading">
            <div className="why-heading-card">
              <div className="why-heading-content">
                <div className="why-top-decoration">
                  <span className="why-top-line" />
                  <span className="why-top-star" aria-hidden="true">
                    ✦
                  </span>
                  <span className="why-top-line" />
                </div>

                <span className="why-eyebrow">
                  <span />
                  {w.tag || "THE ELITE DIFFERENCE"}
                  <span />
                </span>

                <h2>
                  {w.title || "Why Choose"} <em>{w.emphasis || "Us?"}</em>
                </h2>

                <div className="why-title-decoration">
                  <span />
                  <i aria-hidden="true">✦</i>
                  <span />
                </div>

                <span className="why-heading-note">
                  {w.note || "COMFORT · CARE · EXPERIENCE"}
                </span>
              </div>
            </div>

            <div className="why-intro-text">
              <span className="why-intro-mark" aria-hidden="true">
                “
              </span>

              <p>
                {w.subtitle ||
                  "At Elite Escape, we believe a great hotel experience is about more than just a place to stay. It is about comfort, thoughtful service, delicious dining and the little details that make every visit special."}
              </p>

              <p>
                {w.secondaryText ||
                  "Our aim is to bring together elegant surroundings, quality hospitality and welcoming experiences for every guest."}
              </p>

              <div className="why-intro-bottom">
                <span />
                <small>{w.bottomLabel || "THE ELITE EXPERIENCE"}</small>
              </div>
            </div>
          </div>

          {/* 4 CORE HIGHLIGHTS ROW */}
          <div className="why-highlights">
            {highlights.map((item) => (
              <div className="why-highlight" key={item.number}>
                <div className="why-highlight-top">
                  <span className="why-highlight-icon" aria-hidden="true">
                    {item.icon}
                  </span>
                  <span className="why-highlight-number">{item.number}</span>
                </div>

                <div>
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* MIDDLE DIVIDER */}
          <div className="why-middle-divider">
            <span />
            <div className="why-divider-center">
              <i aria-hidden="true">✧</i>
              <span>THE EXPERIENCE</span>
              <i aria-hidden="true">✧</i>
            </div>
            <span />
          </div>

          {/* FEATURE HEADING */}
          <div className="why-feature-heading">
            <div>
              <span className="why-small-label">
                <i /> THE REASONS TO LOVE US
              </span>
              <h3>Designed Around Your Experience</h3>
            </div>

            <p>
              Every little detail matters. Explore what makes your stay and
              dining experience special.
            </p>
          </div>

          {/* 8 FEATURE CARDS GRID */}
          <div className="why-grid">
            {items.map((item, index) => {
              const isSelected = activeCard === index;
              return (
                <article
                  className={`why-card ${isSelected ? "is-active" : ""}`}
                  key={item.num || index}
                  onMouseEnter={() => setActiveCard(index)}
                  onMouseLeave={() => setActiveCard(null)}
                  onClick={() => setActiveCard(index)}
                >
                  <div className="why-card-top">
                    <span className="why-number">
                      {item.num || String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="why-card-icon" aria-hidden="true">
                      {item.icon || "✧"}
                    </span>
                  </div>

                  <div className="why-card-content">
                    <span className="why-card-detail">
                      {item.detail || "THE ELITE EXPERIENCE"}
                    </span>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>

                  <div className="why-card-bottom">
                    <span className="why-card-line" />
                    <span className="why-card-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </div>
                </article>
              );
            })}
          </div>

          {/* BOTTOM LUXURY BANNER */}
          <div className="why-bottom-banner">
            <div className="why-banner-content">
              <span className="why-banner-eyebrow">
                WELCOME TO ELITE ESCAPE
              </span>

              <h3>
                Your Comfort.
                <br />
                <em>Our Commitment.</em>
              </h3>

              <p>
                More than a destination, it is an experience shaped by comfort,
                care and moments you will always remember.
              </p>

              <Link to="/rooms" className="why-banner-button">
                EXPLORE ROOMS <span aria-hidden="true">↗</span>
              </Link>
            </div>

            <div className="why-banner-side">
              <span>ELITE</span>
              <span className="why-banner-side-line" />
              <span>ESCAPE</span>
              <i aria-hidden="true">✧</i>
            </div>
          </div>
<<<<<<< HEAD

        </div>
      </section>
    </>
=======
        </div>
      </section>
    </main>
>>>>>>> 489ef085d6584801052c1a9d1f3926f06c22333b
  );
}