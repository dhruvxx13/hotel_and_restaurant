
import React, { useMemo, useRef, useState } from "react";
import "./Menu.css";

const menuData = [
  {
    category: "Cold & Hot",
    items: [
      { id: 1, name: "Cold Coffee", price: 120, photo: "photo-1461023058943-07fcbe16d735" },
      { id: 2, name: "Hot Chocolate", price: 140, photo: "photo-1542990253-0b8be7c8c6a0" }
    ]
  },
  {
    category: "Papad & Fries",
    items: [
      { id: 3, name: "Masala Papad", price: 70, photo: "photo-1601050690597-df0568f70950" },
      { id: 4, name: "Peri Peri French Fries", price: 130, photo: "photo-1573080496219-bb080dd4f877" }
    ]
  },
  {
    category: "Chinese Soup",
    items: [
      { id: 5, name: "Manchow Soup", price: 110, photo: "photo-1547592166-23ac45744acd" },
      { id: 6, name: "Hot & Sour Soup", price: 120, photo: "photo-1547592180-85f173990554" }
    ]
  },
  {
    category: "Salad & Raita",
    items: [
      { id: 7, name: "Fresh Garden Salad", price: 100, photo: "photo-1512621776951-a57141f2eefd" },
      { id: 8, name: "Boondi Raita", price: 90, photo: "photo-1547592180-85f173990554" }
    ]
  },
  {
    category: "Chinese Starter",
    items: [
      { id: 9, name: "Veg Manchurian", price: 180, photo: "photo-1512058564366-18510be2db19" },
      { id: 10, name: "Paneer Chilli", price: 220, photo: "photo-1547592180-85f173990554" }
    ]
  },
  {
    category: "Tandoori Khajana",
    items: [
      { id: 11, name: "Paneer Tikka", price: 240, photo: "photo-1567188040759-fb8a883dc6d8" },
      { id: 12, name: "Tandoori Platter", price: 320, photo: "photo-1544025162-d76694265947" }
    ]
  },
  {
    category: "Pasta",
    items: [
      { id: 13, name: "White Sauce Pasta", price: 220, photo: "photo-1473093295043-cdd812d0e601" },
      { id: 14, name: "Red Sauce Pasta", price: 210, photo: "photo-1551183053-bf91a1d81141" }
    ]
  },
  {
    category: "Baked Dish",
    items: [
      { id: 15, name: "Baked Macaroni", price: 240, photo: "photo-1473093295043-cdd812d0e601" },
      { id: 16, name: "Cheese Baked Vegetables", price: 260, photo: "photo-1547592180-85f173990554" }
    ]
  },
  {
    category: "Noodles",
    items: [
      { id: 17, name: "Hakka Noodles", price: 170, photo: "photo-1569718212165-3a8278d5f624" },
      { id: 18, name: "Schezwan Noodles", price: 190, photo: "photo-1569718212165-3a8278d5f624" }
    ]
  },
  {
    category: "Chinese Rice",
    items: [
      { id: 19, name: "Veg Fried Rice", price: 180, photo: "photo-1512058564366-18510be2db19" },
      { id: 20, name: "Schezwan Rice", price: 200, photo: "photo-1512058564366-18510be2db19" }
    ]
  },
  {
    category: "Pizza",
    items: [
      { id: 21, name: "Margherita Pizza", price: 220, photo: "photo-1571407970349-bc81e7e96d47" },
      { id: 22, name: "Farmhouse Pizza", price: 290, photo: "photo-1571407970349-bc81e7e96d47" }
    ]
  },
  {
    category: "Sandwich",
    items: [
      { id: 23, name: "Veg Grill Sandwich", price: 150, photo: "photo-1528735602780-2552fd46c7af" },
      { id: 24, name: "Cheese Sandwich", price: 170, photo: "photo-1528735602780-2552fd46c7af" }
    ]
  },
  {
    category: "Burger",
    items: [
      { id: 25, name: "Classic Veg Burger", price: 160, photo: "photo-1568901346375-23c9450c58cd" },
      { id: 26, name: "Cheese Burger", price: 190, photo: "photo-1550547660-d9450f859349" }
    ]
  },
  {
    category: "Special Sizzler",
    items: [
      { id: 27, name: "Veg Sizzler", price: 320, photo: "photo-1544025162-d76694265947" },
      { id: 28, name: "Paneer Sizzler", price: 350, photo: "photo-1547592180-85f173990554" }
    ]
  },
  {
    category: "Kathiyawadi",
    items: [
      { id: 29, name: "Sev Tameta", price: 180, photo: "photo-1547592180-85f173990554" },
      { id: 30, name: "Ringan No Oro", price: 190, photo: "photo-1567188040759-fb8a883dc6d8" }
    ]
  },
  {
    category: "Indian Veg Garden",
    items: [
      { id: 31, name: "Mix Veg", price: 200, photo: "photo-1547592180-85f173990554" },
      { id: 32, name: "Veg Kolhapuri", price: 220, photo: "photo-1567188040759-fb8a883dc6d8" }
    ]
  },
  {
    category: "Indian Paneer Surprise",
    items: [
      { id: 33, name: "Paneer Butter Masala", price: 240, photo: "photo-1631452180519-c014fe946bc7" },
      { id: 34, name: "Paneer Lababdar", price: 250, photo: "photo-1567188040759-fb8a883dc6d8" }
    ]
  },
  {
    category: "Kofta Curry",
    items: [
      { id: 35, name: "Malai Kofta", price: 240, photo: "photo-1631452180519-c014fe946bc7" },
      { id: 36, name: "Veg Kofta Curry", price: 220, photo: "photo-1547592180-85f173990554" }
    ]
  },
  {
    category: "Kaju & Cheese Curry",
    items: [
      { id: 37, name: "Kaju Curry", price: 260, photo: "photo-1631452180519-c014fe946bc7" },
      { id: 38, name: "Cheese Butter Masala", price: 270, photo: "photo-1567188040759-fb8a883dc6d8" }
    ]
  },
  {
    category: "Indian Tandoori Roti",
    items: [
      { id: 39, name: "Butter Naan", price: 55, photo: "photo-1626082927389-6cd097cdc6ec" },
      { id: 40, name: "Tandoori Roti", price: 35, photo: "photo-1626082927389-6cd097cdc6ec" }
    ]
  },
  {
    category: "Dal",
    items: [
      { id: 41, name: "Dal Fry", price: 160, photo: "photo-1546833999-b9f581a1996d" },
      { id: 42, name: "Dal Tadka", price: 180, photo: "photo-1546833999-b9f581a1996d" }
    ]
  },
  {
    category: "Rice",
    items: [
      { id: 43, name: "Jeera Rice", price: 150, photo: "photo-1512058564366-18510be2db19" },
      { id: 44, name: "Veg Pulao", price: 190, photo: "photo-1512058564366-18510be2db19" }
    ]
  },
  {
    category: "Dosa",
    items: [
      { id: 45, name: "Masala Dosa", price: 140, photo: "photo-1668236543090-82eba5ee5976" },
      { id: 46, name: "Cheese Dosa", price: 170, photo: "photo-1630384060421-cb20d0e0649d" }
    ]
  },
  {
    category: "Uttapam",
    items: [
      { id: 47, name: "Onion Uttapam", price: 140, photo: "photo-1630384060421-cb20d0e0649d" },
      { id: 48, name: "Mix Veg Uttapam", price: 160, photo: "photo-1668236543090-82eba5ee5976" }
    ]
  },
  {
    category: "Punjabi Fix Thali",
    items: [
      { id: 49, name: "Punjabi Special Thali", price: 280, photo: "photo-1547592180-85f173990554" },
      { id: 50, name: "Gujarati Special Thali", price: 250, photo: "photo-1547592180-85f173990554" }
    ]
  },
  {
    category: "Milkshake",
    items: [
      { id: 51, name: "Chocolate Milkshake", price: 140, photo: "photo-1572490122747-3968b75cc699" },
      { id: 52, name: "Strawberry Milkshake", price: 150, photo: "photo-1572490122747-3968b75cc699" }
    ]
  },
  {
    category: "Juice & Mocktail",
    items: [
      { id: 53, name: "Fresh Lime Soda", price: 90, photo: "photo-1513558161293-cdaf765edfd4" },
      { id: 54, name: "Watermelon Juice", price: 110, photo: "photo-1622597467836-f3285f2131b8" }
    ]
  },
  {
    category: "Dessert",
    items: [
      { id: 55, name: "Gulab Jamun", price: 100, photo: "photo-1666190092159-3b6c1b1b1a1a" },
      { id: 56, name: "Chocolate Brownie", price: 150, photo: "photo-1606313564200-e75d5e30476c" }
    ]
  }
];

const categories = ["All", ...menuData.map((group) => group.category)];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState({});
  const [showBooking, setShowBooking] = useState(false);

  const searchInputRef = useRef(null);

  // Explore button: scroll to menu and focus search
  const handleExploreMenu = () => {
    document.getElementById("ee-food-menu")?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

    setTimeout(() => {
      searchInputRef.current?.focus();
    }, 600);
  };

  const allItems = useMemo(
    () => menuData.flatMap((group) => group.items),
    []
  );

  const filteredItems = useMemo(() => {
    return allItems.filter((item) => {
      const category = menuData.find((group) =>
        group.items.some((food) => food.id === item.id)
      )?.category;

      const matchesCategory =
        activeCategory === "All" || category === activeCategory;

      const matchesSearch = item.name
        .toLowerCase()
        .includes(search.trim().toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search, allItems]);

  const cartItems = Object.values(cart);

  const cartCount = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const addToCart = (item) => {
    setCart((previous) => ({
      ...previous,
      [item.id]: previous[item.id]
        ? {
            ...previous[item.id],
            quantity: previous[item.id].quantity + 1
          }
        : { ...item, quantity: 1 }
    }));
  };

  const updateQuantity = (id, change) => {
    setCart((previous) => {
      const updated = { ...previous };

      if (!updated[id]) return previous;

      updated[id] = {
        ...updated[id],
        quantity: updated[id].quantity + change
      };

      if (updated[id].quantity <= 0) {
        delete updated[id];
      }

      return updated;
    });
  };

  const sendBooking = () => {
    if (cartItems.length === 0) {
      alert("Please select at least one dish.");
      return;
    }

    const message = cartItems
      .map(
        (item) =>
          `${item.name} x ${item.quantity} = ₹${item.price * item.quantity}`
      )
      .join("\n");

    const text = encodeURIComponent(
      `Hello Elite Escape!\nI would like to enquire about these menu items:\n\n${message}\n\nTotal: ₹${total}`
    );

    window.open(`https://wa.me/?text=${text}`, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="ee-menu-page">

      {/* HERO */}
      <section className="ee-top-hero">
        <div className="ee-top-hero-content">
          <span className="ee-hero-label">
            <i></i> OUR EXCLUSIVE MENU <i></i>
          </span>

          <h1>
            Discover the Art of
            <br />
            <em>Fine Vegetarian Dining</em>
          </h1>

          <div className="ee-hero-line"></div>

          <p>
            Experience exceptional flavours and unforgettable
            dining at Elite Escape Hotel & Restaurant.
          </p>

          <button
            type="button"
            className="ee-explore-btn"
            onClick={handleExploreMenu}
          >
            EXPLORE OUR MENU <span>→</span>
          </button>
        </div>
      </section>

      {/* INTRO */}
      <section className="ee-menu-intro" id="ee-food-menu">
        <div className="ee-section-divider">
          <span></span> ✦ <span></span>
        </div>

        <span className="ee-intro-label">A TASTE OF EXCELLENCE</span>

        <h2>
          Our Culinary <em>Collection</em>
        </h2>

        <p>
          From authentic Indian favourites to global inspirations,
          every dish is made to delight.
        </p>
      </section>

      {/* MENU CONTENT */}
      <section className="ee-menu-content">
        <div className="ee-menu-toolbar">
          <div>
            <span className="ee-toolbar-label">DISCOVER OUR FLAVOURS</span>
            <h2>Explore The Menu</h2>
          </div>

          <div className="ee-menu-search">
            <span>⌕</span>
            <input
              ref={searchInputRef}
              type="text"
              placeholder="Search your favourite dish..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search menu dishes"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
              >
                ×
              </button>
            )}
          </div>
        </div>

        {/* CATEGORY FILTERS */}
        <div className="ee-category-list">
          {categories.map((category) => (
            <button
              type="button"
              key={category}
              className={
                activeCategory === category
                  ? "ee-category-btn active"
                  : "ee-category-btn"
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* FOOD CARDS */}
        <div className="ee-food-grid">
          {filteredItems.map((item) => {
            const selected = cart[item.id];

            return (
              <article className="ee-food-card" key={item.id}>
                <div className="ee-food-image">
                  <img
                    src={`https://images.unsplash.com/${item.photo}?auto=format&fit=crop&w=700&q=85`}
                    alt={item.name}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src =
                        "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=85";
                    }}
                  />

                  <span className="ee-veg-tag">
                    <i></i> PURE VEG
                  </span>
                </div>

                <div className="ee-food-info">
                  <h3>{item.name}</h3>

                  <div className="ee-food-bottom">
                    <strong>₹{item.price}</strong>

                    {selected ? (
                      <div className="ee-quantity">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, -1)}
                          aria-label={`Remove one ${item.name}`}
                        >
                          −
                        </button>

                        <span>{selected.quantity}</span>

                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, 1)}
                          aria-label={`Add one ${item.name}`}
                        >
                          +
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        className="ee-add-btn"
                        onClick={() => addToCart(item)}
                      >
                        + ADD
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {filteredItems.length === 0 && (
          <div className="ee-empty">
            <h3>No dishes found</h3>
            <p>Try another search or choose a different category.</p>

            <button
              type="button"
              onClick={() => {
                setSearch("");
                setActiveCategory("All");
              }}
            >
              SHOW ALL DISHES
            </button>
          </div>
        )}
      </section>

      {/* BOOKING SUMMARY */}
      <section className="ee-booking-section" id="ee-booking">
        <div className="ee-booking-heading">
          <span>YOUR FAVOURITES</span>
          <h2>Your Selection</h2>
          <p>Review your selected dishes before sending your enquiry.</p>
        </div>

        <div className="ee-booking-card">
          {cartItems.length === 0 ? (
            <div className="ee-empty-cart">
              <span className="ee-cart-icon">♧</span>
              <h3>Your selection is empty</h3>
              <p>Add your favourite dishes to see your summary here.</p>
              <a href="#ee-food-menu">EXPLORE DISHES</a>
            </div>
          ) : (
            <>
              <div className="ee-cart-items">
                {cartItems.map((item) => (
                  <div className="ee-cart-item" key={item.id}>
                    <div>
                      <h4>{item.name}</h4>
                      <span>₹{item.price} × {item.quantity}</span>
                    </div>

                    <div className="ee-cart-controls">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, -1)}
                      >
                        −
                      </button>

                      <strong>{item.quantity}</strong>

                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, 1)}
                      >
                        +
                      </button>
                    </div>

                    <strong>₹{item.price * item.quantity}</strong>
                  </div>
                ))}
              </div>

              <div className="ee-cart-total">
                <span>Estimated Total</span>
                <strong>₹{total}</strong>
              </div>

              <button
                type="button"
                className="ee-booking-btn"
                onClick={sendBooking}
              >
                SEND ENQUIRY ON WHATSAPP →
              </button>

              <button
                type="button"
                className="ee-clear-btn"
                onClick={() => setCart({})}
              >
                CLEAR SELECTION
              </button>
            </>
          )}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="ee-menu-footer">
        <div className="ee-footer-brand">Elite Escape</div>
        <p>Hotel & Restaurant</p>
        <span>
          © {new Date().getFullYear()} Elite Escape. All Rights Reserved.
        </span>
      </footer>

      {/* FLOATING SELECTION BUTTON */}
      {cartCount > 0 && (
        <button
          type="button"
          className="ee-floating-cart"
          onClick={() => setShowBooking(!showBooking)}
        >
          ♧ {cartCount} ITEMS · ₹{total}
        </button>
      )}

      {/* CART POPUP */}
      {showBooking && (
        <div className="ee-cart-popup">
          <button
            type="button"
            className="ee-popup-close"
            onClick={() => setShowBooking(false)}
            aria-label="Close selection popup"
          >
            ×
          </button>

          <h3>Your Selection</h3>
          <p>{cartCount} items selected</p>
          <strong>₹{total}</strong>

          <a
            href="#ee-booking"
            onClick={() => setShowBooking(false)}
          >
            VIEW SUMMARY
          </a>
        </div>
      )}

    </main>
  );
}
