import React, { useState } from "react";
import PageHero from "../../Components/PageHero/PageHero";
import { images } from "../Data/siteData";
import "./Facilities.css";

const defaultFacilityCategories = [
  {
    id: "events",
    title: "Events & Celebrations",
    iconType: "users",
    items: [
      "Spacious Party Plot",
      "A.C. Banquet Hall",
      "Birthday & Kitty Parties",
      "Anniversaries & Get-Togethers",
    ],
  },
  {
    id: "dining",
    title: "Dining & Leisure",
    featured: true,
    iconType: "cup",
    items: [
      "Multi-Cuisine Restaurant",
      "Premium Lounge & Café",
      "In-Room Dining (24/7)",
      "Live Kitchen & Mocktail Bar",
    ],
  },
  {
    id: "comfort",
    title: "Comfort & Convenience",
    iconType: "wifi",
    items: [
      "High-Speed Free Wi-Fi",
      "Complimentary Valet Parking",
      "Climate Control (AC)",
      "Professional Laundry Service",
    ],
  },
  {
    id: "hospitality",
    title: "Guest & Travel Desk",
    iconType: "bag",
    items: [
      "24/7 Front Desk & Concierge",
      "Express Check-In & Check-Out",
      "Luggage Storage Assistance",
      "Local Sightseeing & Cab Desk",
    ],
  },
  {
    id: "wellness",
    title: "Recreation & Wellness",
    featured: true,
    iconType: "drop",
    items: [
      "Swimming Pool & Sun Deck",
      "Fitness & Yoga Studio",
      "Landscaped Garden Walkways",
      "Indoor Games & Kids Zone",
    ],
  },
  {
    id: "safety",
    title: "Safety & Hygiene",
    iconType: "shield",
    items: [
      "24/7 CCTV Surveillance",
      "Daily Sanitized Housekeeping",
      "100% Power Backup",
      "Doctor on Call & First Aid",
    ],
  },
];

function FacilityIcon({ type }) {
  switch (type) {
    case "users":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case "cup":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
          <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
          <line x1="6" y1="2" x2="6" y2="4" />
          <line x1="10" y1="2" x2="10" y2="4" />
          <line x1="14" y1="2" x2="14" y2="4" />
        </svg>
      );
    case "wifi":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M5 12.55a11 11 0 0 1 14.08 0" />
          <path d="M1.42 9a16 16 0 0 1 21.16 0" />
          <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
          <circle cx="12" cy="20" r="1" fill="currentColor" />
        </svg>
      );
    case "bag":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="3" y="7" width="18" height="13" rx="2" />
          <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
          <line x1="9" y1="7" x2="9" y2="20" />
          <line x1="15" y1="7" x2="15" y2="20" />
        </svg>
      );
    case "drop":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
        </svg>
      );
    case "shield":
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <circle cx="12" cy="16" r="1" fill="currentColor" />
        </svg>
      );
  }
}

export default function Facilities({ t, standalone = true }) {
  const [hoveredId, setHoveredId] = useState(null);

  const f = t?.facility || {};
  const categories =
    f.categories?.length > 0 ? f.categories : defaultFacilityCategories;

  return (
    <>
      {standalone && (
        <PageHero
          tag={f.tag || "Our Facilities"}
          title={f.title || "World-Class Facilities"}
          subtitle={
            f.subtitle ||
            "Experience the perfect blend of modern luxury and warm hospitality, designed for your utmost comfort and convenience."
          }
          image={images.pool}
        />
      )}

      <section id="facilities" className="facilities-showcase-section">
        <div className="facilities-showcase-wrap">
          <div className="facilities-showcase-header">
            <span className="facilities-eyebrow">
              {f.tag || "OUR AMENITIES"}
            </span>
            <h2>{f.title || "World-Class Facilities"}</h2>
            <p>
              {f.subtitle ||
                "Experience the perfect blend of modern luxury and warm hospitality, designed for your utmost comfort and convenience."}
            </p>
            <span className="facilities-gold-divider" aria-hidden="true" />
          </div>

          <div className="facilities-checklist-grid">
            {categories.map((cat, idx) => {
              const cardKey = cat.id || idx;
              const isFeatured = Boolean(cat.featured) || hoveredId === cardKey;

              return (
                <article
                  key={cardKey}
                  className={`facility-checklist-card ${isFeatured ? "is-featured" : ""}`}
                  onMouseEnter={() => setHoveredId(cardKey)}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  <div className="facility-circle-badge">
                    <FacilityIcon type={cat.iconType} />
                  </div>

                  <h3 className="facility-card-heading">{cat.title}</h3>

                  <ul className="facility-checklist">
                    {(cat.items || []).map((point, pointIdx) => (
                      <li key={pointIdx}>
                        <span className="facility-check-mark" aria-hidden="true">
                          ✓
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}