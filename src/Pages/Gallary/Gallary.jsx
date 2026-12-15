import React, {
  useEffect,
  useState,
  useCallback,
  useMemo
} from "react";

import PageHero from "../../Components/PageHero/PageHero";
import { galleryItems, images } from "../Data/siteData";
import "./Gallary.css";

// Unsplash URLs ko fast grid thumbnails ke liye optimize karne ka helper
const optimizeGalleryUrl = (url, width = 800, quality = 75) => {
  if (!url || typeof url !== "string" || !url.includes("images.unsplash.com")) {
    return url;
  }

  try {
    const parsed = new URL(url);
    parsed.searchParams.set("auto", "format");
    parsed.searchParams.set("fit", "crop");
    parsed.searchParams.set("w", String(width));
    parsed.searchParams.set("q", String(quality));
    return parsed.toString();
  } catch {
    const separator = url.includes("?") ? "&" : "?";
    return `${url}${separator}auto=format&fit=crop&w=${width}&q=${quality}`;
  }
};

// PREMIUM HOTEL & RESTAURANT PHOTOS
const extraGalleryItems = [
  // HOTEL & ROOMS
  {
    id: "hotel-1",
    category: "Hotel & Rooms",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200",
    en: { title: "Luxury Hotel Exterior", caption: "A beautiful and welcoming hotel experience." }
  },
  {
    id: "hotel-2",
    category: "Hotel & Rooms",
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1200",
    en: { title: "Elegant Hotel", caption: "Discover comfort and modern hospitality." }
  },
  {
    id: "hotel-3",
    category: "Hotel & Rooms",
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1200",
    en: { title: "Luxury Bedroom", caption: "Relax in a beautifully designed room." }
  },
  {
    id: "hotel-4",
    category: "Hotel & Rooms",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1200",
    en: { title: "Premium Guest Room", caption: "Comfort meets elegant design." }
  },
  {
    id: "hotel-5",
    category: "Hotel & Rooms",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200",
    en: { title: "Elegant Room Interior", caption: "Beautiful interiors and a relaxing stay." }
  },
  {
    id: "hotel-6",
    category: "Hotel & Rooms",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200",
    en: { title: "Deluxe Hotel Suite", caption: "Enjoy a premium hospitality experience." }
  },
  {
    id: "hotel-7",
    category: "Hotel & Rooms",
    image: "https://images.unsplash.com/photo-1591088398332-8a7791972843?w=1200",
    en: { title: "Modern Guest Room", caption: "Designed for a comfortable stay." }
  },
  {
    id: "hotel-8",
    category: "Hotel & Rooms",
    image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=1200",
    en: { title: "Premium Hotel Suite", caption: "A relaxing place to unwind." }
  },

  // RESTAURANT & FOOD
  {
    id: "food-1",
    category: "Restaurant & Food",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200",
    en: { title: "Fine Dining Restaurant", caption: "Enjoy a memorable dining experience." }
  },
  {
    id: "food-2",
    category: "Restaurant & Food",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200",
    en: { title: "Restaurant Interior", caption: "A beautiful ambience for every occasion." }
  },
  {
    id: "food-3",
    category: "Restaurant & Food",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1200",
    en: { title: "Fresh Healthy Salad", caption: "Fresh ingredients and delicious flavours." }
  },
  {
    id: "food-4",
    category: "Restaurant & Food",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1200",
    en: { title: "Italian Pizza", caption: "Freshly prepared and full of flavour." }
  },
  {
    id: "food-5",
    category: "Restaurant & Food",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1200",
    en: { title: "Special Burger", caption: "A delicious treat for food lovers." }
  },
  {
    id: "food-6",
    category: "Restaurant & Food",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1200",
    en: { title: "Delicious Dining", caption: "Taste the art of fine dining." }
  },
  {
    id: "food-7",
    category: "Restaurant & Food",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=1200",
    en: { title: "Special Food Platter", caption: "Delicious food made with fresh ingredients." }
  },
  {
    id: "food-8",
    category: "Restaurant & Food",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200",
    en: { title: "Chef Special Dish", caption: "Discover our delicious food collection." }
  },

  // HOTEL SPACES
  {
    id: "space-1",
    category: "Hotel Spaces",
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200",
    en: { title: "Hotel Swimming Pool", caption: "Enjoy our beautiful hotel pool." }
  },
  {
    id: "space-2",
    category: "Hotel Spaces",
    image: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=1200",
    en: { title: "Poolside Area", caption: "A refreshing space to relax." }
  },
  {
    id: "space-3",
    category: "Hotel Spaces",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200",
    en: { title: "Luxury Hotel Lounge", caption: "Elegant interiors and welcoming comfort." }
  },
  {
    id: "space-4",
    category: "Hotel Spaces",
    image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1200",
    en: { title: "Banquet Hall", caption: "Celebrate your special occasions with us." }
  },
  {
    id: "space-5",
    category: "Hotel Spaces",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200",
    en: { title: "Hotel Interior Design", caption: "Explore our stylish hotel interiors." }
  },
  {
    id: "space-6",
    category: "Hotel Spaces",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200",
    en: { title: "Premium Living Space", caption: "Beautifully designed spaces." }
  },
  {
    id: "space-7",
    category: "Hotel Spaces",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200",
    en: { title: "Modern Hotel Interior", caption: "A perfect blend of style and comfort." }
  },
  {
    id: "space-8",
    category: "Hotel Spaces",
    image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1200",
    en: { title: "Elegant Hotel Reception", caption: "A warm welcome awaits you." }
  }
];

// REMOVE NATURE PHOTOS FROM OLD GALLERY
const isNaturePhoto = (item) => {
  const meta = item.en || item;

  const value = [
    item.category,
    meta.title,
    meta.caption,
    item.title,
    item.caption
  ].join(" ").toLowerCase();

  return /nature|mountain|forest|waterfall|landscape|jungle|wildlife|river|lake|beach|garden view|sunset|sunrise|countryside|green valley/.test(value);
};

// AUTOMATICALLY GROUP OLD GALLERY PHOTOS
const getGalleryGroup = (item) => {
  const meta = item.en || item;

  const value = `${item.category || ""} ${meta.title || ""} ${meta.caption || ""}`.toLowerCase();

  if (/food|restaurant|dining|pizza|burger|dish|salad|meal|cafe|kitchen|menu/.test(value)) {
    return "Restaurant & Food";
  }

  if (/room|bedroom|suite|guest room|accommodation/.test(value)) {
    return "Hotel & Rooms";
  }

  return "Hotel Spaces";
};

export default function Gallary({
  t,
  language,
  standalone = true
}) {
  const [filter, setFilter] = useState("all");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const g = t?.gallery || {};

  // COMBINE OLD HOTEL PHOTOS + NEW PHOTOS
  const allGalleryItems = useMemo(() => {
    const oldPhotos = galleryItems
      .filter((item) => !isNaturePhoto(item))
      .map((item) => ({
        ...item,
        galleryGroup: getGalleryGroup(item)
      }));

    return [...oldPhotos, ...extraGalleryItems];
  }, []);

  // FILTER PHOTOS
  const visibleItems = useMemo(() => {
    return filter === "all"
      ? allGalleryItems
      : allGalleryItems.filter(
          (item) => (item.galleryGroup || item.category) === filter
        );
  }, [filter, allGalleryItems]);

  const activeItem =
    lightboxIndex !== null
      ? visibleItems[lightboxIndex]
      : null;

  // LANGUAGE SUPPORT
  const getMeta = (item) =>
    item?.[language] || item?.en || {
      title: "Gallery",
      caption: ""
    };

  // CLOSE PREVIEW
  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const showPrevious = useCallback(() => {
    if (visibleItems.length <= 1) return;

    setLightboxIndex((current) =>
      current === 0
        ? visibleItems.length - 1
        : current - 1
    );
  }, [visibleItems.length]);

  const showNext = useCallback(() => {
    if (visibleItems.length <= 1) return;

    setLightboxIndex((current) =>
      current === visibleItems.length - 1
        ? 0
        : current + 1
    );
  }, [visibleItems.length]);

  // KEYBOARD NAVIGATION
  useEffect(() => {
    if (lightboxIndex === null) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrevious();
      if (e.key === "ArrowRight") showNext();
    };

    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, showNext, showPrevious]);

  // PREMIUM FILTERS
  const filters = [
    { id: "all", label: "All Spaces", number: "01" },
    { id: "Hotel & Rooms", label: "Hotel & Rooms", number: "02" },
    { id: "Restaurant & Food", label: "Restaurant & Food", number: "03" },
    { id: "Hotel Spaces", label: "Hotel Spaces", number: "04" }
  ];

  return (
    <>
      {/* PAGE HERO */}
      {standalone && (
        <PageHero
          tag={g.tag || "Our Gallery"}
          title={g.title || "Explore Our Gallery"}
          subtitle={g.subtitle || "Discover the Elite Escape experience."}
          image={optimizeGalleryUrl(images.pool, 1200, 75)}
        />
      )}

      <section
        id="gallery"
        className="section bg-heritage-pattern gallery-section"
      >
        <div className="wrap">

          {/* GALLERY HEADING */}
          <div className="section-header-center gallery-heading">
            <span className="eyebrow">
              {g.tag || "OUR VISUAL JOURNEY"}
            </span>

            <h2>
              {g.title || "Explore Our Gallery"}
            </h2>

            <div className="title-bar" />

            <p>
              {g.subtitle ||
                "Explore our luxury rooms, elegant interiors, delicious dining and beautiful hotel spaces."}
            </p>
          </div>

          {/* PREMIUM CATEGORY FILTERS */}
          <div className="gallery-filter-wrapper">
            <div
              className="gallery-filter-bar"
              role="tablist"
              aria-label="Gallery categories"
            >
              {filters.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === tab.id}
                  className={`gallery-filter-btn ${
                    filter === tab.id ? "active" : ""
                  }`}
                  onClick={() => {
                    setFilter(tab.id);
                    setLightboxIndex(null);
                  }}
                >
                  <span className="filter-number">
                    {tab.number}
                  </span>

                  <span className="filter-label">
                    {tab.label}
                  </span>

                  <span className="filter-arrow">
                    ↗
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* GALLERY COUNT */}
          <div className="gallery-results">
            <span>OUR COLLECTION</span>

            <span>
              {String(visibleItems.length).padStart(2, "0")} PHOTOGRAPHS
            </span>
          </div>

          {/* GALLERY GRID */}
          {visibleItems.length > 0 ? (
            <div className="gallery-grid">
              {visibleItems.map((item, index) => {
                const meta = getMeta(item);

                return (
                  <button
                    type="button"
                    className="gallery-card"
                    key={item.id || index}
                    onClick={() => setLightboxIndex(index)}
                    aria-label={`View ${meta.title}`}
                  >
                    <div className="gallery-image-wrap">
                      <img
                        src={optimizeGalleryUrl(item.image, 700, 75)}
                        alt={meta.title}
                        loading="lazy"
                        decoding="async"
                      />

                      <span
                        className="gallery-view-icon"
                        aria-hidden="true"
                      >
                        ↗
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

        {/* LIGHTBOX */}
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
              {/* CLOSE BUTTON */}
              <button
                type="button"
                className="lightbox-close"
                aria-label="Close preview"
                onClick={closeLightbox}
              >
                ×
              </button>

              {/* PREVIOUS / NEXT */}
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

              <img
                src={optimizeGalleryUrl(activeItem.image, 1200, 80)}
                alt={getMeta(activeItem).title}
                decoding="async"
              />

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