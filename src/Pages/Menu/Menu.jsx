
import React, { useState } from "react";
import "./Menu.css";

const menuPages = [
  {
    category: "Cold & Hot",
    subtitle: "Refreshing Drinks",
    items: [
      { name: "Cold Coffee", price: 120, description: "Chilled creamy coffee", image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500" },
      { name: "Fresh Lime Soda", price: 90, description: "Fresh sweet and salty lime", image: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=500" },
      { name: "Hot Coffee", price: 80, description: "Freshly brewed coffee", image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500" },
      { name: "Chocolate Milkshake", price: 140, description: "Rich chocolate shake", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500" },
    ],
  },
  {
    category: "Soups & Starters",
    subtitle: "Begin Your Experience",
    items: [
      { name: "Tomato Soup", price: 110, description: "Classic creamy tomato soup", image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=500" },
      { name: "Paneer Tikka", price: 250, description: "Smoky grilled paneer", image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=500" },
      { name: "Veg Manchurian", price: 180, description: "Crispy vegetable dumplings", image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=500" },
      { name: "Hara Bhara Kebab", price: 190, description: "Green vegetable kebabs", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500" },
    ],
  },
  {
    category: "Indian Main Course",
    subtitle: "Royal Indian Flavours",
    items: [
      { name: "Paneer Butter Masala", price: 280, description: "Paneer in rich buttery gravy", image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500" },
      { name: "Kaju Curry", price: 320, description: "Cashew curry with spices", image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=500" },
      { name: "Dal Tadka", price: 180, description: "Traditional yellow lentils", image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500" },
      { name: "Mix Veg", price: 220, description: "Seasonal vegetables curry", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500" },
    ],
  },
  {
    category: "Rice & Biryani",
    subtitle: "Aromatic & Delicious",
    items: [
      { name: "Veg Biryani", price: 220, description: "Aromatic basmati rice", image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=500" },
      { name: "Jeera Rice", price: 150, description: "Rice tempered with cumin", image: "https://images.unsplash.com/photo-1516684732162-798a0062be99?w=500" },
      { name: "Veg Pulao", price: 180, description: "Fragrant vegetable rice", image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=500" },
      { name: "Dal Khichdi", price: 170, description: "Comforting rice and lentils", image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=500" },
    ],
  },
  {
    category: "Chinese & Italian",
    subtitle: "International Selection",
    items: [
      { name: "Hakka Noodles", price: 180, description: "Wok-tossed noodles", image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500" },
      { name: "Veg Fried Rice", price: 170, description: "Chinese-style fried rice", image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500" },
      { name: "White Sauce Pasta", price: 230, description: "Creamy Italian pasta", image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=500" },
      { name: "Margherita Pizza", price: 250, description: "Classic cheese pizza", image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500" },
    ],
  },
  {
    category: "Desserts",
    subtitle: "Sweet Endings",
    items: [
      { name: "Chocolate Brownie", price: 150, description: "Warm chocolate brownie", image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500" },
      { name: "Ice Cream", price: 100, description: "Delicious scoop of ice cream", image: "https://images.unsplash.com/photo-1501446529957-6226bd447c46?w=500" },
      { name: "Gulab Jamun", price: 90, description: "Traditional Indian sweet", image: "https://images.unsplash.com/photo-1666190092159-5a5e1c2e8b9d?w=500" },
      { name: "Cheesecake", price: 180, description: "Creamy classic cheesecake", image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500" },
    ],
  },
];

export default function Menu() {
  const [isOpen, setIsOpen] = useState(false);
  const [spread, setSpread] = useState(0);
  const [turning, setTurning] = useState(false);
  const [direction, setDirection] = useState("");

  const totalSpreads = Math.ceil(menuPages.length / 2);
  const leftPage = menuPages[spread * 2];
  const rightPage = menuPages[spread * 2 + 1];

  const turnPage = (dir) => {
    if (turning) return;

    if (dir === "next" && spread >= totalSpreads - 1) return;
    if (dir === "prev" && spread <= 0) return;

    setDirection(dir);
    setTurning(true);

    setTimeout(() => {
      setSpread((current) =>
        dir === "next" ? current + 1 : current - 1
      );
      setTurning(false);
      setDirection("");
    }, 650);
  };

  const renderPage = (page, pageNumber) => (
    <div className="menu-paper">
      {page ? (
        <>
          <div className="menu-page-heading">
            <span>ELITE ESCAPE</span>
            <h2>{page.category}</h2>
            <p>{page.subtitle}</p>
            <div className="menu-heading-line" />
          </div>

          <div className="menu-items">
            {page.items.map((item, index) => (
              <div className="menu-item" key={item.name}>
                <img src={item.image} alt={item.name} loading="lazy" />
                <div className="menu-item-info">
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                  <span>₹ {item.price}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="menu-page-footer">
            <span>ELITE ESCAPE • RESTAURANT</span>
            <span>{String(pageNumber).padStart(2, "0")}</span>
          </div>
        </>
      ) : (
        <div className="menu-empty-page">
          <h2>ELITE ESCAPE</h2>
          <p>Thank you for dining with us.</p>
        </div>
      )}
    </div>
  );

  return (
    <section className="menu-book-section">
      <div className="menu-section-title">
        <span>OUR SPECIAL SELECTION</span>
        <h1>Explore Our Menu</h1>
        <p>Discover delicious flavours in every page.</p>
      </div>

      {!isOpen ? (
        <div className="menu-book-cover">
          <div className="cover-inner">
            <div className="cover-decoration">
              <span className="cover-small">WELCOME TO</span>
              <h1>ELITE ESCAPE</h1>
              <div className="cover-line" />
              <h2>RESTAURANT</h2>
              <p>THE MENU</p>
              <div className="cover-bottom">TASTE THE EXPERIENCE</div>
            </div>
          </div>

          <button
            className="open-book-btn"
            onClick={() => setIsOpen(true)}
          >
            OPEN MENU BOOK <span>→</span>
          </button>
        </div>
      ) : (
        <>
          <div className="book-wrapper">
            <button
              className="book-nav book-prev"
              onClick={() => turnPage("prev")}
              disabled={spread === 0 || turning}
              aria-label="Previous page"
            >
              ‹
            </button>

            <div className="menu-book">
              <div className="book-spine" />

              <div
                className="book-page book-left"
                onClick={() => turnPage("prev")}
                title="Click to go to previous page"
              >
                {renderPage(leftPage, spread * 2 + 1)}
              </div>

              <div
                className="book-page book-right"
                onClick={() => turnPage("next")}
                title="Click to go to next page"
              >
                {renderPage(rightPage, spread * 2 + 2)}
              </div>

              {turning && (
                <div
                  className={`flipping-page ${
                    direction === "next"
                      ? "flip-next"
                      : "flip-prev"
                  }`}
                >
                  {direction === "next"
                    ? renderPage(rightPage, spread * 2 + 2)
                    : renderPage(leftPage, spread * 2 + 1)}
                </div>
              )}
            </div>

            <button
              className="book-nav book-next"
              onClick={() => turnPage("next")}
              disabled={spread === totalSpreads - 1 || turning}
              aria-label="Next page"
            >
              ›
            </button>
          </div>

          <div className="book-controls">
            <button
              onClick={() => turnPage("prev")}
              disabled={spread === 0 || turning}
            >
              ← Previous
            </button>

            <span>
              {spread * 2 + 1} – {Math.min(spread * 2 + 2, menuPages.length)}
              {" / "}{menuPages.length}
            </span>

            <button
              onClick={() => turnPage("next")}
              disabled={spread === totalSpreads - 1 || turning}
            >
              Next →
            </button>
          </div>

          <button
            className="close-book-btn"
            onClick={() => {
              setIsOpen(false);
              setSpread(0);
            }}
          >
            Close Book
          </button>
        </>
      )}
    </section>
  );
}
