
import React, { useRef, useState } from "react";
import "./Menu.css";

const menuData = [
  {
    category: "Cold & Hot",
    image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=800&q=80",
    items: [
      { name: "Cold Coffee", price: "₹120.00" },
      { name: "Hot Coffee", price: "₹90.00" },
      { name: "Masala Tea", price: "₹40.00" },
      { name: "Fresh Lime Soda", price: "₹90.00" },
      { name: "Chocolate Milkshake", price: "₹140.00" },
      { name: "Oreo Milkshake", price: "₹150.00" }
    ]
  },
  {
    category: "Papad & Fries",
    image: "https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=800&q=80",
    items: [
      { name: "Roasted Papad", price: "₹40.00" },
      { name: "Masala Papad", price: "₹70.00" },
      { name: "French Fries", price: "₹120.00" },
      { name: "Peri Peri Fries", price: "₹140.00" },
      { name: "Cheese Fries", price: "₹160.00" }
    ]
  },
  {
    category: "Chinese Soup",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=80",
    items: [
      { name: "Veg Manchow Soup", price: "₹110.00" },
      { name: "Hot & Sour Soup", price: "₹120.00" },
      { name: "Sweet Corn Soup", price: "₹110.00" },
      { name: "Tomato Soup", price: "₹100.00" },
      { name: "Clear Vegetable Soup", price: "₹100.00" }
    ]
  },
  {
    category: "Salad & Raita",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80",
    items: [
      { name: "Green Salad", price: "₹90.00" },
      { name: "Russian Salad", price: "₹150.00" },
      { name: "Boondi Raita", price: "₹90.00" },
      { name: "Pineapple Raita", price: "₹120.00" },
      { name: "Mix Vegetable Raita", price: "₹110.00" }
    ]
  },
  {
    category: "Chinese Starter",
    image: "https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?auto=format&fit=crop&w=800&q=80",
    items: [
      { name: "Veg Manchurian Dry", price: "₹180.00" },
      { name: "Veg Manchurian Gravy", price: "₹190.00" },
      { name: "Paneer Chilli Dry", price: "₹220.00" },
      { name: "Paneer Chilli Gravy", price: "₹230.00" },
      { name: "Crispy Corn", price: "₹180.00" },
      { name: "Spring Roll", price: "₹160.00" },
      { name: "Veg 65", price: "₹170.00" },
      { name: "Honey Chilli Potato", price: "₹180.00" }
    ]
  },
  {
    category: "Tandoori Khajana",
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=80",
    items: [
      { name: "Paneer Tikka", price: "₹250.00" },
      { name: "Malai Paneer Tikka", price: "₹270.00" },
      { name: "Achari Paneer Tikka", price: "₹260.00" },
      { name: "Mushroom Tikka", price: "₹230.00" },
      { name: "Hara Bhara Kebab", price: "₹200.00" },
      { name: "Veg Seekh Kebab", price: "₹210.00" },
      { name: "Tandoori Aloo", price: "₹180.00" },
      { name: "Paneer Shashlik", price: "₹280.00" }
    ]
  },
  {
    category: "Pasta",
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=800&q=80",
    items: [
      { name: "White Sauce Pasta", price: "₹180.00" },
      { name: "Red Sauce Pasta", price: "₹170.00" },
      { name: "Pink Sauce Pasta", price: "₹190.00" },
      { name: "Arrabiata Pasta", price: "₹190.00" },
      { name: "Alfredo Pasta", price: "₹200.00" },
      { name: "Mac & Cheese Pasta", price: "₹210.00" },
      { name: "Pesto Pasta", price: "₹200.00" }
    ]
  },
  {
    category: "Baked Dish",
    image: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?auto=format&fit=crop&w=800&q=80",
    items: [
      { name: "Veg Baked Dish", price: "₹220.00" },
      { name: "Cheese Baked Dish", price: "₹250.00" },
      { name: "Mexican Baked Dish", price: "₹240.00" },
      { name: "Italian Baked Dish", price: "₹250.00" }
    ]
  },
  {
    category: "Noodles",
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=800&q=80",
    items: [
      { name: "Veg Hakka Noodles", price: "₹160.00" },
      { name: "Schezwan Noodles", price: "₹180.00" },
      { name: "Chilli Garlic Noodles", price: "₹180.00" },
      { name: "Singapore Noodles", price: "₹200.00" },
      { name: "Paneer Noodles", price: "₹210.00" }
    ]
  },
  {
    category: "Chinese Rice",
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=800&q=80",
    items: [
      { name: "Veg Fried Rice", price: "₹160.00" },
      { name: "Schezwan Fried Rice", price: "₹180.00" },
      { name: "Triple Schezwan Rice", price: "₹220.00" },
      { name: "Paneer Fried Rice", price: "₹200.00" },
      { name: "Garlic Fried Rice", price: "₹180.00" }
    ]
  },
  {
    category: "Pizza",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80",
    items: [
      { name: "Margherita Pizza", price: "₹180.00" },
      { name: "Farmhouse Pizza", price: "₹250.00" },
      { name: "Paneer Tikka Pizza", price: "₹260.00" },
      { name: "Mexican Pizza", price: "₹240.00" },
      { name: "Cheese Burst Pizza", price: "₹280.00" }
    ]
  },
  {
    category: "Sandwich",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=80",
    items: [
      { name: "Veg Sandwich", price: "₹100.00" },
      { name: "Cheese Sandwich", price: "₹130.00" },
      { name: "Club Sandwich", price: "₹170.00" },
      { name: "Grilled Sandwich", price: "₹140.00" },
      { name: "Paneer Sandwich", price: "₹160.00" }
    ]
  },
  {
    category: "Burger",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80",
    items: [
      { name: "Veg Burger", price: "₹100.00" },
      { name: "Cheese Burger", price: "₹130.00" },
      { name: "Paneer Burger", price: "₹150.00" },
      { name: "Crispy Burger", price: "₹140.00" },
      { name: "Double Cheese Burger", price: "₹180.00" }
    ]
  },
  {
    category: "Special Sizzler",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
    items: [
      { name: "Chinese Sizzler", price: "₹320.00" },
      { name: "Paneer Sizzler", price: "₹350.00" },
      { name: "Mexican Sizzler", price: "₹340.00" },
      { name: "Italian Sizzler", price: "₹360.00" }
    ]
  },
  {
    category: "Kathiyawadi",
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80",
    items: [
      { name: "Sev Tameta", price: "₹160.00" },
      { name: "Ringan Bharta", price: "₹180.00" },
      { name: "Lasaniya Batata", price: "₹170.00" },
      { name: "Bharela Ringan", price: "₹190.00" },
      { name: "Kathiyawadi Thali", price: "₹250.00" }
    ]
  },
  {
    category: "Indian Veg Garden",
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=80",
    items: [
      { name: "Mix Veg", price: "₹190.00" },
      { name: "Veg Kolhapuri", price: "₹200.00" },
      { name: "Veg Handi", price: "₹210.00" },
      { name: "Veg Jaipuri", price: "₹210.00" },
      { name: "Navratan Korma", price: "₹220.00" }
    ]
  },
  {
    category: "Indian Paneer Surprise",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80",
    items: [
      { name: "Paneer Butter Masala", price: "₹230.00" },
      { name: "Kadai Paneer", price: "₹220.00" },
      { name: "Shahi Paneer", price: "₹240.00" },
      { name: "Paneer Lababdar", price: "₹250.00" },
      { name: "Palak Paneer", price: "₹210.00" }
    ]
  },
  {
    category: "Kofta Curry",
    image: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=800&q=80",
    items: [
      { name: "Malai Kofta", price: "₹220.00" },
      { name: "Veg Kofta Curry", price: "₹200.00" },
      { name: "Nargisi Kofta", price: "₹230.00" },
      { name: "Cheese Kofta", price: "₹240.00" }
    ]
  },
  {
    category: "Kaju & Cheese Curry",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80",
    items: [
      { name: "Kaju Curry", price: "₹250.00" },
      { name: "Kaju Masala", price: "₹260.00" },
      { name: "Kaju Paneer", price: "₹270.00" },
      { name: "Cheese Butter Masala", price: "₹250.00" },
      { name: "Kaju Cheese Curry", price: "₹280.00" }
    ]
  },
  {
    category: "Indian Tandoori Roti",
    image: "https://cloverstatic.com/menu-assets/items/M6AH2H2JZB55G.jpeg",
    items: [
      { name: "Butter Roti", price: "₹30.00" },
      { name: "Plain Naan", price: "₹45.00" },
      { name: "Tandoori Naan", price: "₹50.00" },
      { name: "Butter Naan", price: "₹55.00" },
      { name: "Garlic Naan", price: "₹70.00" },
      { name: "Butter Garlic Naan", price: "₹80.00" },
      { name: "Cheese Naan", price: "₹90.00" },
      { name: "Stuffed Naan", price: "₹100.00" },
      { name: "Lachha Paratha", price: "₹60.00" }
    ]
  },
  {
    category: "Dal",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80",
    items: [
      { name: "Dal Fry", price: "₹150.00" },
      { name: "Dal Tadka", price: "₹170.00" },
      { name: "Dal Makhani", price: "₹200.00" },
      { name: "Gujarati Dal", price: "₹130.00" }
    ]
  },
  {
    category: "Rice",
    image: "https://images.unsplash.com/photo-1516714435131-44d6b64dc6a2?auto=format&fit=crop&w=800&q=80",
    items: [
      { name: "Steam Rice", price: "₹110.00" },
      { name: "Jeera Rice", price: "₹140.00" },
      { name: "Veg Pulao", price: "₹170.00" },
      { name: "Peas Pulao", price: "₹160.00" },
      { name: "Veg Biryani", price: "₹190.00" }
    ]
  },
  {
    category: "Dosa",
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=800&q=80",
    items: [
      { name: "Plain Dosa", price: "₹100.00" },
      { name: "Masala Dosa", price: "₹130.00" },
      { name: "Mysore Masala Dosa", price: "₹150.00" },
      { name: "Cheese Dosa", price: "₹160.00" },
      { name: "Paper Dosa", price: "₹140.00" },
      { name: "Cheese Mysore Dosa", price: "₹180.00" }
    ]
  },
  {
    category: "Uttapam",
    image: "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=800&q=80",
    items: [
      { name: "Plain Uttapam", price: "₹110.00" },
      { name: "Onion Uttapam", price: "₹130.00" },
      { name: "Tomato Uttapam", price: "₹130.00" },
      { name: "Mix Veg Uttapam", price: "₹150.00" },
      { name: "Cheese Uttapam", price: "₹170.00" }
    ]
  }
];

export default function Menu() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const [isBookOpen, setIsBookOpen] = useState(false);
  const [isOpening, setIsOpening] = useState(false);
  const [flipDirection, setFlipDirection] = useState("next");

  const touchStart = useRef({ x: 0, y: 0 });
  const didSwipe = useRef(false);
  const flipTimer = useRef(null);
  const clickTimer = useRef(null);

  const currentMenu = menuData[currentIndex];

  // OPEN BOOK
  const openBook = (index = 0) => {
    if (isOpening) return;

    if (isBookOpen) {
      setCurrentIndex(index);
      return;
    }

    setCurrentIndex(index);
    setIsOpening(true);

    window.setTimeout(() => {
      setIsBookOpen(true);
      setIsOpening(false);
    }, 750);
  };

  // CHANGE CATEGORY
  const changePage = (direction) => {
    if (isFlipping) return;

    const newIndex =
      direction === "next"
        ? (currentIndex + 1) % menuData.length
        : (currentIndex - 1 + menuData.length) % menuData.length;

    setFlipDirection(direction);
    setIsFlipping(true);

    window.clearTimeout(flipTimer.current);

    flipTimer.current = window.setTimeout(() => {
      setCurrentIndex(newIndex);
      setIsFlipping(false);
    }, 450);
  };

  const handlePrev = () => changePage("prev");
  const handleNext = () => changePage("next");

  // START SWIPE ON SUB PAGE
  const handleSwipeStart = (e) => {
    if (e.pointerType !== "touch") return;

    touchStart.current = {
      x: e.clientX,
      y: e.clientY
    };

    didSwipe.current = false;
  };

  // END SWIPE ON SUB PAGE
  const handleSwipeEnd = (e) => {
    if (e.pointerType !== "touch") return;

    const dx = e.clientX - touchStart.current.x;
    const dy = e.clientY - touchStart.current.y;

    if (Math.abs(dx) < 40) return;
    if (Math.abs(dx) < Math.abs(dy)) return;

    didSwipe.current = true;

    if (dx < 0) {
      handleNext();
    } else {
      handlePrev();
    }

    window.clearTimeout(clickTimer.current);
    clickTimer.current = window.setTimeout(() => {
      didSwipe.current = false;
    }, 500);
  };

  // PREVENT DOUBLE NAVIGATION AFTER SWIPE
  const handlePageClick = (direction) => {
    if (didSwipe.current) {
      didSwipe.current = false;
      window.clearTimeout(clickTimer.current);
      return;
    }

    if (direction === "next") {
      handleNext();
    } else {
      handlePrev();
    }
  };

  return (
    <main className="menu-page">

      {/* INTRO */}
      <section className="menu-intro">
        <span className="menu-eyebrow">ELITE ESCAPE</span>
        <h1>Our Food Menu</h1>
        <p>Discover delicious flavours in every page.</p>
      </section>

      {/* CLOSED BOOK */}
      {!isBookOpen && (
        <section className="closed-book-area">

          <div
            className={`closed-book ${isOpening ? "cover-opening" : ""}`}
            onClick={() => openBook(0)}
          >
            <div className="closed-book-cover">

              <div className="cover-decoration cover-decoration-top">✦</div>

              <div className="cover-logo">ELITE ESCAPE</div>

              <div className="cover-line"></div>

              <h2>OUR FOOD MENU</h2>
              <p>A Taste of Excellence</p>

              <div className="cover-food-icon">🍽️</div>

              <div className="cover-bottom">
                HOTEL &amp; RESTAURANT
              </div>

              <div className="cover-decoration cover-decoration-bottom">✦</div>

            </div>
          </div>

          <button
            className="open-book-btn"
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              openBook(0);
            }}
          >
            OPEN MENU <span className="open-arrow">→</span>
          </button>

          <p className="cover-hint">
            Click the book to explore our delicious menu
          </p>

        </section>
      )}

      {/* OPEN BOOK */}
      {isBookOpen && (
        <section className="flipbook-wrapper">

          <div className="book-shell">

            <div
              className={`book-container ${
                isFlipping ? `flip-${flipDirection}` : ""
              }`}
            >

              {/* LEFT SUB PAGE */}
              <div
                className="book-left"
                onPointerDown={handleSwipeStart}
                onPointerUp={handleSwipeEnd}
                onPointerCancel={() => {
                  touchStart.current = { x: 0, y: 0 };
                }}
                onClick={() => handlePageClick("prev")}
                title="Swipe right for previous category"
              >

                <img
                  key={currentMenu.category}
                  src={currentMenu.image}
                  alt={`${currentMenu.category} food`}
                  loading="eager"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />

                <div className="left-overlay"></div>

                <div className="left-content">
                  <span>ELITE ESCAPE</span>
                  <h2>{currentMenu.category}</h2>
                  <p>Fresh • Delicious • Special</p>
                </div>

                <div className="left-page-number">
                  {String(currentIndex * 2 + 1).padStart(2, "0")}
                </div>

              </div>

              {/* RIGHT SUB PAGE */}
              <div
                className="book-right"
                onPointerDown={handleSwipeStart}
                onPointerUp={handleSwipeEnd}
                onPointerCancel={() => {
                  touchStart.current = { x: 0, y: 0 };
                }}
                onClick={() => handlePageClick("next")}
                title="Swipe left for next category"
              >

                <div className="right-page-content">

                  <span className="page-label">
                    OUR SPECIAL SELECTION
                  </span>

                  <h2 className="menu-category-title">
                    {currentMenu.category}
                  </h2>

                  <div className="menu-title-line"></div>

                  <ul className="menu-list">
                    {currentMenu.items.map((item, idx) => (
                      <li
                        className="menu-item"
                        key={`${item.name}-${idx}`}
                      >
                        <span className="item-name">
                          {item.name}
                        </span>

                        <span className="item-dots"></span>

                        <span className="item-price">
                          {item.price}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="page-footer">
                    <span>Thank you for dining with us</span>
                    <span>
                      {String(currentIndex * 2 + 2).padStart(2, "0")}
                    </span>
                  </div>

                </div>

              </div>

              <div className="book-spine"></div>

            </div>

          </div>

          <p className="book-instruction">
            Swipe left or right on any page to turn the menu.
          </p>

        </section>
      )}

      {/* BOTTOM MENU CATEGORY CARDS */}
      <section className="bottom-menu-section">

        <div className="bottom-menu-heading">
          <span>ELITE ESCAPE</span>
          <h2>Explore Our Menu</h2>
          <p>
            Discover delicious food from all our special categories.
          </p>
        </div>

        <div className="bottom-menu-grid">

          {menuData.map((category, index) => (
            <div className="bottom-menu-card" key={category.category}>

              <img
                src={category.image}
                alt={category.category}
                loading="lazy"
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />

              <div className="bottom-menu-card-content">
                <h3>{category.category}</h3>

                <p>{category.items.length} Delicious Items</p>

                <button
                  type="button"
                  onClick={() => {
                    openBook(index);

                    window.scrollTo({
                      top: 0,
                      behavior: "smooth"
                    });
                  }}
                >
                  VIEW MENU →
                </button>
              </div>

            </div>
          ))}

        </div>
      </section>

    </main>
  );
}
