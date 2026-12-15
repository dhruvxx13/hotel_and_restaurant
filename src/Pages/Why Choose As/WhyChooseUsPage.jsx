import React, { useState } from "react";
import { Link } from "react-router-dom";
import PageHero from "../../Components/PageHero/PageHero";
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
  const [activeCard, setActiveCard] = useState(null);

  const w = t?.whyChooseUs || {};
  const items = w.items?.length ? w.items : defaultItems;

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

        </div>
      </section>
    </>
  );
}