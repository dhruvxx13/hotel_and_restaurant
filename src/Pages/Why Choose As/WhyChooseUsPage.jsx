<<<<<<< Updated upstream
import React, { useState } from "react";
import { Link } from "react-router-dom";
import PageHero from "../../Components/PageHero/PageHero";
import { images } from "../Data/siteData";
=======

import React from "react";
import { Link } from "react-router-dom";
import {
  Award,
  Heart,
  Coffee,
  ShieldCheck,
  Sparkles,
  Headset,
  ArrowRight,
  CheckCircle2
} from "lucide-react";
>>>>>>> Stashed changes
import "./WhyChooseUsPage.css";

const features = [
  {
    icon: <Award />,
    number: "01",
    title: "Premium Comfort",
    text: "Relax in thoughtfully designed spaces with comfort and peaceful surroundings."
  },
  {
    icon: <Heart />,
    number: "02",
    title: "Warm Hospitality",
    text: "Friendly service and personal attention make every guest feel welcome."
  },
  {
    icon: <Coffee />,
    number: "03",
    title: "Quality Dining",
    text: "Enjoy delicious flavours, freshly prepared food and a delightful dining experience."
  },
  {
    icon: <ShieldCheck />,
    number: "04",
    title: "Clean & Safe",
    text: "Clean and welcoming spaces help you enjoy a comfortable and worry-free stay."
  },
  {
    icon: <Sparkles />,
    number: "05",
    title: "Thoughtful Details",
    text: "Every little detail is carefully considered to make your visit special."
  },
  {
    icon: <Headset />,
    number: "06",
    title: "Guest Assistance",
    text: "Our helpful team is always ready to make your experience smooth and easy."
  }
];

<<<<<<< Updated upstream
export default function WhyChooseUs({ t, standalone = false }) {
  const [activeCard, setActiveCard] = useState(null);

  const w = t?.whyChooseUs || {};
  const items = w.items?.length ? w.items : defaultItems;

  const highlights = [
    { number: "01", title: "Thoughtful Service", desc: "Care in every detail", icon: "✧" },
    { number: "02", title: "Elegant Spaces", desc: "Comfort with style", icon: "◇" },
    { number: "03", title: "Quality Dining", desc: "Flavours to remember", icon: "✦" },
    { number: "04", title: "Special Moments", desc: "Memories that last", icon: "☆" }
  ];

=======
export default function WhyChooseUsPage() {
>>>>>>> Stashed changes
  return (
    <main className="luxury-why-page">

      {/* HERO */}
      <section className="luxury-why-hero">
        <div className="luxury-hero-content">
          <span className="luxury-eyebrow">
            THE ELITE ESCAPE EXPERIENCE
          </span>

<<<<<<< Updated upstream
          {/* TOP INTRODUCTION (ROYAL CREST + EDITORIAL QUOTE) */}
          <div className="why-heading">
            <div className="why-heading-card">
              <div className="why-heading-content">
                <div className="why-top-decoration">
                  <span className="why-top-line" />
                  <span className="why-top-star">✦</span>
                  <span className="why-top-line" />
                </div>

                <span className="why-eyebrow">
                  <span />
                  {w.tag || "THE ELITE DIFFERENCE"}
                  <span />
                </span>

                <h2>
                  {w.title || "Why Choose"} <em>Us?</em>
                </h2>

                <div className="why-title-decoration">
                  <span />
                  <i>✦</i>
                  <span />
                </div>

                <span className="why-heading-note">
                  COMFORT · CARE · EXPERIENCE
                </span>
              </div>
            </div>

            <div className="why-intro-text">
              <span className="why-intro-mark" aria-hidden="true">“</span>
              <p>
                {w.subtitle ||
                  "At Elite Escape, we believe a great hotel experience is about more than just a place to stay. It is about comfort, thoughtful service, delicious dining and the little details that make every visit special."}
              </p>
              <p>
                Our aim is to bring together elegant surroundings, quality
                hospitality and welcoming experiences for every guest.
              </p>
              <div className="why-intro-bottom">
                <span />
                <small>THE ELITE EXPERIENCE</small>
              </div>
            </div>
          </div>

          {/* 4 CORE PILLARS / HIGHLIGHTS */}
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

          {/* MIDDLE DECORATIVE DIVIDER */}
          <div className="why-middle-divider">
            <span />
            <div className="why-divider-center">
              <i>✧</i>
              <span>THE EXPERIENCE</span>
              <i>✧</i>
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

          {/* 8 FEATURE CARDS */}
          <div className="why-grid">
            {items.map((item, index) => {
              const isSelected = activeCard === index;
              return (
                <article
                  className={`why-card ${isSelected ? "is-active" : ""}`}
                  key={item.num || index}
                  style={{ "--card-index": index }}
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
                    <span className="why-card-arrow" aria-hidden="true">↗</span>
                  </div>
                </article>
              );
            })}
          </div>

          {/* MIDDLE IMAGE EXPERIENCE */}
          <section className="why-experience">
            <div className="why-experience-image">
              <img
                src={
                  images.lounge ||
                  "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=85"
                }
                alt="Elegant hotel interior"
              />

              <div className="why-image-overlay" />

              <div className="why-image-caption">
                <span>THE ELITE ESCAPE</span>
                <p>A place to feel at home.</p>
              </div>

              <div className="why-image-number">01 / 04</div>
              <div className="why-image-frame" />
            </div>

            <div className="why-experience-content">
              <span className="why-small-label">
                <i /> A DIFFERENT KIND OF EXPERIENCE
              </span>

              <h3>
                Where Every
                <br />
                Moment Feels <em>Special.</em>
              </h3>

              <div className="why-experience-divider">
                <span />
                <i>✦</i>
                <span />
              </div>

              <p>
                We believe the best experiences are created through thoughtful
                hospitality, beautiful surroundings and attention to the
                smallest details.
              </p>

              <p>
                Whether you visit for a relaxing stay, a delicious meal or a
                special celebration, we look forward to making your time
                memorable.
              </p>

              <div className="why-experience-points">
                <div>
                  <span>✦</span>
                  <p>Comfortable & welcoming atmosphere</p>
                </div>
                <div>
                  <span>✦</span>
                  <p>Thoughtful service at every step</p>
                </div>
                <div>
                  <span>✦</span>
                  <p>Experiences worth remembering</p>
                </div>
              </div>

              <div className="why-experience-sign">
                <span className="why-sign-line" />
                <span>THE ART OF HOSPITALITY</span>
              </div>
            </div>
          </section>

          {/* BOTTOM DECORATIVE MESSAGE */}
          <div className="why-message-strip">
            <div className="why-message-icon" aria-hidden="true">✧</div>
            <div>
              <span>A WARM WELCOME AWAITS</span>
              <h4>Beautiful moments begin with a wonderful experience.</h4>
            </div>
            <div className="why-message-star" aria-hidden="true">✦</div>
          </div>

          {/* FINAL LUXURY BANNER */}
          <div className="why-bottom-banner">
            <div className="why-banner-decoration" aria-hidden="true">✦</div>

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

              <Link to="/contact" className="why-banner-button">
                DISCOVER MORE <span>↗</span>
              </Link>
            </div>

            <div className="why-banner-side">
              <span>ELITE</span>
              <span className="why-banner-side-line" />
              <span>ESCAPE</span>
              <i>✧</i>
            </div>

            <div className="why-banner-watermark" aria-hidden="true">E</div>
            <div className="why-banner-corner" aria-hidden="true">✧</div>
          </div>
=======
          <h1>
            Discover Comfort.
            <br />
            <span>Experience Excellence.</span>
          </h1>

          <p>
            A perfect blend of relaxing comfort, warm hospitality
            and delightful dining — created to make every visit memorable.
          </p>
>>>>>>> Stashed changes

          <Link to="/rooms" className="luxury-hero-btn">
            Explore Our Rooms <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* INTRO */}
      <section className="luxury-why-intro">
        <span className="luxury-section-label">WHY CHOOSE US</span>
        <h2>A Stay That Feels Special</h2>
        <p>
          We believe great hospitality is found in the little things.
          Discover what makes every experience at Elite Escape special.
        </p>
      </section>

      {/* FEATURES */}
      <section className="luxury-feature-section">
        <div className="luxury-feature-grid">
          {features.map((item) => (
            <article className="luxury-feature-card" key={item.number}>
              <div className="luxury-feature-top">
                <div className="luxury-feature-icon">
                  {item.icon}
                </div>
                <span>{item.number}</span>
              </div>

              <h3>{item.title}</h3>
              <p>{item.text}</p>

              <div className="luxury-feature-bottom">
                <span></span>
                <CheckCircle2 size={17} />
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* PROMISE */}
      <section className="luxury-promise">
        <div className="luxury-promise-content">
          <span className="luxury-section-label">OUR PROMISE</span>
          <h2>Hospitality With Heart.</h2>
          <p>
            Your comfort and satisfaction matter to us.
            From the welcoming atmosphere to thoughtful service,
            we aim to make every moment enjoyable.
          </p>
        </div>

        <div className="luxury-promise-list">
          <div><CheckCircle2 /> Comfortable surroundings</div>
          <div><CheckCircle2 /> Friendly guest service</div>
          <div><CheckCircle2 /> Quality dining experience</div>
        </div>
      </section>

      {/* CTA */}
      <section className="luxury-why-cta">
        <span>YOUR NEXT EXPERIENCE AWAITS</span>
        <h2>Make Beautiful Memories.</h2>
        <p>
          Discover the comfort and warmth of Elite Escape.
          We look forward to welcoming you.
        </p>

        <Link to="/rooms" className="luxury-cta-btn">
          Discover Our Rooms <ArrowRight size={17} />
        </Link>
      </section>

    </main>
  );
}