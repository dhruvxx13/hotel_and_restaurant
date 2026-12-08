import React, { useState } from "react";
import "./Menu.css";

const menuData = [
  {
    category: "Chinese Starter",
    image:
      "https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?auto=format&fit=crop&w=800&q=80",
    items: [
      { name: "Veg Manchurian Dry", price: "₹180.00" },
      { name: "Veg Manchurian Gravy", price: "₹190.00" },
      { name: "Paneer Chilli Dry", price: "₹220.00" },
      { name: "Paneer Chilli Gravy", price: "₹230.00" },
      { name: "Crispy Corn", price: "₹180.00" },
      { name: "Spring Roll", price: "₹160.00" },
      { name: "Veg 65", price: "₹170.00" },
      { name: "Honey Chilli Potato", price: "₹180.00" },
    ],
  },
  {
    category: "Tandoori Khajana",
    image:
      "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=80",
    items: [
      { name: "Paneer Tikka", price: "₹250.00" },
      { name: "Malai Paneer Tikka", price: "₹270.00" },
      { name: "Achari Paneer Tikka", price: "₹260.00" },
      { name: "Mushroom Tikka", price: "₹230.00" },
      { name: "Hara Bhara Kebab", price: "₹200.00" },
      { name: "Veg Seekh Kebab", price: "₹210.00" },
      { name: "Tandoori Aloo", price: "₹180.00" },
      { name: "Paneer Shashlik", price: "₹280.00" },
    ],
  },
  {
    category: "Pasta",
    image:
      "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=800&q=80",
    items: [
      { name: "White Sauce Pasta", price: "₹180.00" },
      { name: "Red Sauce Pasta", price: "₹170.00" },
      { name: "Pink Sauce Pasta", price: "₹190.00" },
      { name: "Arrabiata Pasta", price: "₹190.00" },
      { name: "Alfredo Pasta", price: "₹200.00" },
      { name: "Mac & Cheese Pasta", price: "₹210.00" },
      { name: "Pesto Pasta", price: "₹200.00" },
    ],
  },
];

const allCategories = [
  {
    name: "Cold & Hot",
    image:
      "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Papad & Fries",
    image:
      "https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Chinese Soup",
    image:
      "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Salad & Raita",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Chinese Starter",
    image:
      "https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Tandoori Khajana",
    image:
      "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Pasta",
    image:
      "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Baked Dish",
    image:
      "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Noodles",
    image:
      "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Chinese Rice",
    image:
      "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Pizza",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Sandwich",
    image:
      "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Burger",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Special Sizzler",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Kathiyawadi",
    image:
      "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Indian Veg Garden",
    image:
      "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Indian Paneer Surprise",
    image:
      "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Kofta Curry",
    image:
      "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Kaju & Cheese Curry",
    image:
      "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Indian Tandoori Roti",
    image:
      "https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Dal",
    image:
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Rice",
    image:
      "https://images.unsplash.com/photo-1516714435131-44d6b64dc6a2?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Dosa",
    image:
      "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Uttapam",
    image:
      "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=400&q=80",
  },
];

export default function Menu() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);

  const changePage = (newIndex) => {
    if (isFlipping) return;
    setIsFlipping(true);
    setTimeout(() => {
      setCurrentIndex(newIndex);
      setIsFlipping(false);
    }, 300);
  };

  const handlePrev = () => {
    const prev = (currentIndex - 1 + menuData.length) % menuData.length;
    changePage(prev);
  };

  const handleNext = () => {
    const next = (currentIndex + 1) % menuData.length;
    changePage(next);
  };

  const handleCategoryClick = (categoryName) => {
    const foundIndex = menuData.findIndex(
      (item) => item.category.toLowerCase() === categoryName.toLowerCase()
    );
    if (foundIndex !== -1) {
      changePage(foundIndex);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const currentMenu = menuData[currentIndex];

  return (
    <div className="menu-page">
      {/* 1. Interactive Flipbook Slider */}
      <div className="flipbook-wrapper">
        <button
          className="nav-btn"
          onClick={handlePrev}
          aria-label="Previous Category"
        >
          &#8249;
        </button>

        <div className="book-container">
          <div className="book-left">
            <img src={currentMenu.image} alt={currentMenu.category} />
            <div className="left-title">{currentMenu.category}</div>
          </div>

          <div className={`book-right ${isFlipping ? "flipping" : ""}`}>
            <h2 className="menu-category-title">{currentMenu.category}</h2>
            <ul className="menu-list">
              {currentMenu.items.map((item, idx) => (
                <li className="menu-item" key={idx}>
                  <span className="item-name">{item.name}</span>
                  <span className="item-dots"></span>
                  <span className="item-price">{item.price}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <button
          className="nav-btn"
          onClick={handleNext}
          aria-label="Next Category"
        >
          &#8250;
        </button>
      </div>

      {/* 2. "Our Delicious Menu" Spiral Notebook Grid */}
      <div className="grid-section">
        <h2 className="section-heading">Our Delicious Menu</h2>
        <div className="category-grid">
          {allCategories.map((cat, idx) => (
            <div
              className="notebook-card"
              key={idx}
              onClick={() => handleCategoryClick(cat.name)}
            >
              <div className="notebook-cover">
                <img src={cat.image} alt={cat.name} />
              </div>
              <p className="notebook-label">{cat.name}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}