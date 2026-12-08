
import React, { useMemo, useState } from "react";
import "./Menu.css";

const menuData = [
  {
    category: "Cold & Hot",
    items: [
      ["Fresh Lime Soda", 90, "Refreshing sweet and salty lime soda.", "photo-1513558161293-cdaf765edfd4"],
      ["Masala Chaas", 70, "Traditional Gujarati spiced buttermilk.", "photo-1544145945-f90425340c7e"],
      ["Cold Coffee", 140, "Chilled creamy coffee.", "photo-1461023058943-07fcbe16d735"],
      ["Hot Chocolate", 160, "Rich chocolate milk.", "photo-1542990253-0b8be4c7b8a9"],
      ["Fresh Watermelon Juice", 120, "Fresh seasonal watermelon juice.", "photo-1622597467836-f3285f2131b8"],
    ],
  },
  {
    category: "Papad & Fries",
    items: [
      ["Masala Papad", 80, "Crispy papad with onion and tomato.", "photo-1547592180-85f173990554"],
      ["Roasted Papad", 40, "Traditional roasted papad.", "photo-1547592180-85f173990554"],
      ["Peri Peri Fries", 150, "Golden fries with peri peri spices.", "photo-1573080496219-bb080dd4f877"],
      ["Cheese Fries", 180, "Crispy fries topped with cheese.", "photo-1573080496219-bb080dd4f877"],
    ],
  },
  {
    category: "Chinese Soup",
    items: [
      ["Veg Manchow Soup", 130, "Spicy vegetable soup with crispy noodles.", "photo-1547592180-85f173990554"],
      ["Sweet Corn Soup", 120, "Creamy sweet corn soup.", "photo-1547592180-85f173990554"],
      ["Hot & Sour Soup", 130, "Classic spicy Chinese soup.", "photo-1547592180-85f173990554"],
      ["Tomato Soup", 110, "Fresh tomato soup with herbs.", "photo-1547592180-85f173990554"],
    ],
  },
  {
    category: "Salad & Raita",
    items: [
      ["Russian Salad", 160, "Fresh vegetables with creamy dressing.", "photo-1512621776951-a57141f2eefd"],
      ["Green Salad", 90, "Fresh seasonal garden vegetables.", "photo-1512621776951-a57141f2eefd"],
      ["Boondi Raita", 90, "Cooling yoghurt with crispy boondi.", "photo-1547592180-85f173990554"],
      ["Pineapple Raita", 120, "Sweet and refreshing pineapple yoghurt.", "photo-1547592180-85f173990554"],
    ],
  },
  {
    category: "Chinese Starter",
    items: [
      ["Veg Manchurian Dry", 190, "Crispy vegetable balls in Chinese spices.", "photo-1512058564366-18510be2db19"],
      ["Paneer Chilli", 240, "Paneer tossed with peppers and sauces.", "photo-1567188040759-fb8a883dc6d8"],
      ["Crispy Corn", 190, "Crunchy corn with spicy seasoning.", "photo-1512058564366-18510be2db19"],
      ["Honey Chilli Potato", 200, "Crispy potato with sweet chilli sauce.", "photo-1512058564366-18510be2db19"],
    ],
  },
  {
    category: "Tandoori Khajana",
    items: [
      ["Paneer Tikka", 260, "Smoky marinated paneer from the tandoor.", "photo-1567188040759-fb8a883dc6d8"],
      ["Malai Paneer Tikka", 280, "Creamy paneer tikka with mild spices.", "photo-1567188040759-fb8a883dc6d8"],
      ["Hara Bhara Kebab", 220, "Green vegetable and spinach kebabs.", "photo-1544025162-d76694265947"],
      ["Tandoori Mushroom", 250, "Mushrooms with traditional tandoori marinade.", "photo-1544025162-d76694265947"],
    ],
  },
  {
    category: "Pasta",
    items: [
      ["White Sauce Pasta", 240, "Creamy Italian-style pasta.", "photo-1473093295043-cdd812d0e601"],
      ["Red Sauce Pasta", 230, "Pasta in rich tomato sauce.", "photo-1551183053-bf91a1d81141"],
      ["Pink Sauce Pasta", 250, "A delicious blend of red and white sauce.", "photo-1473093295043-cdd812d0e601"],
      ["Pesto Pasta", 280, "Pasta with aromatic basil pesto.", "photo-1473093295043-cdd812d0e601"],
    ],
  },
  {
    category: "Baked Dish",
    items: [
      ["Baked Macaroni", 250, "Macaroni baked with cheese.", "photo-1473093295043-cdd812d0e601"],
      ["Cheese Baked Vegetables", 280, "Garden vegetables with melted cheese.", "photo-1574484284002-952d92456975"],
      ["Mexican Baked Dish", 290, "Mexican flavours with a cheesy topping.", "photo-1574484284002-952d92456975"],
    ],
  },
  {
    category: "Noodles",
    items: [
      ["Veg Hakka Noodles", 190, "Wok-tossed vegetable noodles.", "photo-1569718212165-3a8278d5f624"],
      ["Schezwan Noodles", 210, "Spicy noodles with Schezwan sauce.", "photo-1569718212165-3a8278d5f624"],
      ["Singapore Noodles", 230, "Colourful noodles with Asian spices.", "photo-1569718212165-3a8278d5f624"],
    ],
  },
  {
    category: "Chinese Rice",
    items: [
      ["Veg Fried Rice", 190, "Classic vegetable fried rice.", "photo-1603133872878-684f208fb84b"],
      ["Schezwan Fried Rice", 210, "Spicy rice with Schezwan sauce.", "photo-1603133872878-684f208fb84b"],
      ["Triple Schezwan Rice", 260, "Rice, noodles and spicy gravy.", "photo-1603133872878-684f208fb84b"],
    ],
  },
  {
    category: "Pizza",
    items: [
      ["Margherita Pizza", 240, "Classic tomato and mozzarella pizza.", "photo-1574071318508-1cdbab80d002"],
      ["Farmhouse Pizza", 320, "Loaded with fresh garden vegetables.", "photo-1513104890138-7c749659a591"],
      ["Paneer Tikka Pizza", 340, "Tandoori paneer with melted cheese.", "photo-1513104890138-7c749659a591"],
      ["Mexican Pizza", 320, "Spicy Mexican-inspired pizza.", "photo-1574071318508-1cdbab80d002"],
    ],
  },
  {
    category: "Sandwich",
    items: [
      ["Veg Grilled Sandwich", 160, "Grilled sandwich with fresh vegetables.", "photo-1528735602780-2552fd46c7af"],
      ["Cheese Sandwich", 180, "Toasted sandwich with cheese.", "photo-1528735602780-2552fd46c7af"],
      ["Club Sandwich", 210, "Multi-layered vegetable sandwich.", "photo-1528735602780-2552fd46c7af"],
    ],
  },
  {
    category: "Burger",
    items: [
      ["Classic Veg Burger", 150, "Vegetable patty with fresh toppings.", "photo-1568901346375-23c9450c58cd"],
      ["Cheese Burger", 180, "Veg burger with melted cheese.", "photo-1568901346375-23c9450c58cd"],
      ["Paneer Burger", 210, "Spiced paneer burger.", "photo-1568901346375-23c9450c58cd"],
    ],
  },
  {
    category: "Special Sizzler",
    items: [
      ["Mexican Sizzler", 390, "Mexican rice, vegetables and sauces.", "photo-1544025162-d76694265947"],
      ["Chinese Sizzler", 380, "Chinese rice, noodles and vegetables.", "photo-1544025162-d76694265947"],
      ["Paneer Sizzler", 420, "Paneer served with rice and vegetables.", "photo-1544025162-d76694265947"],
    ],
  },
  {
    category: "Kathiyawadi",
    items: [
      ["Sev Tameta", 180, "Traditional tomato curry with sev.", "photo-1546833999-b9f581a1996d"],
      ["Ringan No Oro", 190, "Smoky Gujarati roasted brinjal.", "photo-1546833999-b9f581a1996d"],
      ["Lasaniya Batata", 190, "Potatoes cooked in garlic masala.", "photo-1546833999-b9f581a1996d"],
      ["Bharela Ringan", 210, "Stuffed brinjal Gujarati style.", "photo-1546833999-b9f581a1996d"],
      ["Bajra Rotla", 70, "Traditional millet flatbread.", "photo-1547058881-aa0edd92aab3"],
    ],
  },
  {
    category: "Indian Veg Garden",
    items: [
      ["Veg Kolhapuri", 230, "Mixed vegetables in spicy gravy.", "photo-1546833999-b9f581a1996d"],
      ["Mix Veg", 210, "Seasonal vegetables in Indian masala.", "photo-1546833999-b9f581a1996d"],
      ["Veg Handi", 250, "Mixed vegetables in rich handi gravy.", "photo-1546833999-b9f581a1996d"],
      ["Veg Jaipuri", 240, "Vegetables in a rich aromatic gravy.", "photo-1546833999-b9f581a1996d"],
    ],
  },
  {
    category: "Indian Paneer Surprise",
    items: [
      ["Paneer Butter Masala", 280, "Paneer in creamy tomato gravy.", "photo-1567188040759-fb8a883dc6d8"],
      ["Kadai Paneer", 270, "Paneer with capsicum and kadai masala.", "photo-1567188040759-fb8a883dc6d8"],
      ["Paneer Tikka Masala", 290, "Tandoori paneer in rich gravy.", "photo-1567188040759-fb8a883dc6d8"],
      ["Palak Paneer", 260, "Paneer in fresh spinach gravy.", "photo-1567188040759-fb8a883dc6d8"],
    ],
  },
  {
    category: "Kofta Curry",
    items: [
      ["Malai Kofta", 280, "Soft kofta in creamy gravy.", "photo-1546833999-b9f581a1996d"],
      ["Veg Kofta Curry", 250, "Vegetable dumplings in Indian gravy.", "photo-1546833999-b9f581a1996d"],
      ["Nargisi Kofta", 290, "Special kofta in rich curry.", "photo-1546833999-b9f581a1996d"],
    ],
  },
  {
    category: "Kaju & Cheese Curry",
    items: [
      ["Kaju Curry", 290, "Cashews in rich creamy gravy.", "photo-1546833999-b9f581a1996d"],
      ["Kaju Masala", 300, "Cashews cooked in special masala.", "photo-1546833999-b9f581a1996d"],
      ["Cheese Butter Masala", 290, "Cheese cubes in buttery gravy.", "photo-1546833999-b9f581a1996d"],
      ["Kaju Paneer Masala", 320, "Cashews and paneer in rich gravy.", "photo-1546833999-b9f581a1996d"],
    ],
  },
  {
    category: "Indian Tandoori Roti",
    items: [
      ["Butter Naan", 70, "Soft tandoori naan with butter.", "photo-1547058881-aa0edd92aab3"],
      ["Garlic Naan", 90, "Naan topped with garlic and herbs.", "photo-1547058881-aa0edd92aab3"],
      ["Tandoori Roti", 40, "Traditional whole wheat tandoori roti.", "photo-1547058881-aa0edd92aab3"],
      ["Lachha Paratha", 80, "Flaky layered Indian bread.", "photo-1547058881-aa0edd92aab3"],
    ],
  },
  {
    category: "Dal & Punjabi",
    items: [
      ["Dal Tadka", 190, "Yellow lentils with aromatic tempering.", "photo-1546833999-b9f581a1996d"],
      ["Dal Makhani", 240, "Slow-cooked black lentils and cream.", "photo-1546833999-b9f581a1996d"],
      ["Chole Masala", 200, "Chickpeas in Punjabi masala.", "photo-1546833999-b9f581a1996d"],
      ["Punjabi Kadhi", 190, "Traditional yoghurt and gram flour curry.", "photo-1546833999-b9f581a1996d"],
    ],
  },
  {
    category: "Rice & Biryani",
    items: [
      ["Jeera Rice", 160, "Fragrant basmati rice with cumin.", "photo-1516684732162-798a0062be99"],
      ["Veg Pulao", 200, "Basmati rice with fresh vegetables.", "photo-1516684732162-798a0062be99"],
      ["Veg Biryani", 240, "Aromatic vegetable dum biryani.", "photo-1516684732162-798a0062be99"],
      ["Steam Rice", 130, "Plain steamed basmati rice.", "photo-1516684732162-798a0062be99"],
    ],
  },
  {
    category: "Thali & Combos",
    items: [
      ["Gujarati Special Thali", 280, "Traditional Gujarati meal selection.", "photo-1546833999-b9f581a1996d"],
      ["Punjabi Thali", 320, "North Indian curry, bread and rice.", "photo-1546833999-b9f581a1996d"],
      ["Mini Meal Combo", 220, "A satisfying meal combination.", "photo-1546833999-b9f581a1996d"],
    ],
  },
  {
    category: "Desserts",
    items: [
      ["Gulab Jamun", 100, "Soft milk dumplings in sugar syrup.", "photo-1488477181946-6428a0291777"],
      ["Sizzling Brownie", 220, "Warm brownie with ice cream.", "photo-1563805042-7684c019e1cb"],
      ["Vanilla Ice Cream", 100, "Classic creamy vanilla ice cream.", "photo-1563805042-7684c019e1cb"],
      ["Chocolate Brownie", 160, "Rich chocolate brownie.", "photo-1563805042-7684c019e1cb"],
    ],
  },
];

const money = (amount) => `₹${amount.toLocaleString("en-IN")}`;

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState({});
  const [showCart, setShowCart] = useState(false);

  const categories = ["All", ...menuData.map((section) => section.category)];

  const allItems = useMemo(
    () =>
      menuData.flatMap((section) =>
        section.items.map(([name, price, desc, photo]) => ({
          name,
          price,
          desc,
          photo,
          category: section.category,
        }))
      ),
    []
  );

  const filteredItems = allItems.filter((item) => {
    const matchesCategory =
      activeCategory === "All" || item.category === activeCategory;

    const matchesSearch = `${item.name} ${item.category}`
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const cartItems = allItems.filter((item) => cart[item.name] > 0);

  const cartCount = Object.values(cart).reduce(
    (total, quantity) => total + quantity,
    0
  );

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * cart[item.name],
    0
  );

  const updateQuantity = (name, change) => {
    setCart((previous) => {
      const next = { ...previous };
      const quantity = (next[name] || 0) + change;

      if (quantity <= 0) {
        delete next[name];
      } else {
        next[name] = quantity;
      }

      return next;
    });
  };

  const addToCart = (name) => updateQuantity(name, 1);

  const handleBooking = () => {
    if (!cartCount) return;

    const message = [
      "Hello Elite Escape!",
      "I would like to enquire about these menu items:",
      "",
      ...cartItems.map(
        (item) =>
          `${item.name} x ${cart[item.name]} = ${money(
            item.price * cart[item.name]
          )}`
      ),
      "",
      `Total: ${money(total)}`,
      "",
      "Please confirm availability.",
    ].join("\n");

    window.open(
      `https://wa.me/?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  return (
    <main className="ee-menu-page">
      <section className="ee-menu-hero">
        <div className="ee-menu-hero-image" />
        <div className="ee-menu-hero-overlay" />

        <div className="ee-menu-hero-content">
          <span className="ee-eyebrow">WELCOME TO ELITE ESCAPE</span>
          <div className="ee-hero-line" />
          <h1>
            Discover the Art of
            <br />
            <em>Fine Vegetarian Dining</em>
          </h1>
          <p>
            Exquisite flavours, beautiful ingredients and memorable
            dining experiences.
          </p>
          <a href="#ee-food-menu" className="ee-hero-button">
            EXPLORE OUR MENU <span>↗</span>
          </a>
        </div>

        <span className="ee-hero-side-text">THE ART OF GOOD FOOD</span>
        <div className="ee-hero-bottom">EST. WITH PASSION · MADE WITH LOVE</div>
      </section>

      <section className="ee-menu-intro" id="ee-food-menu">
        <span className="ee-eyebrow ee-dark-eyebrow">
          A WORLD OF FLAVOURS
        </span>
        <h2>
          Our Culinary <em>Collection</em>
        </h2>
        <p>
          From authentic Indian favourites to global inspirations,
          every dish is made to delight.
        </p>
        <div className="ee-intro-decoration">✦</div>
      </section>

      <section className="ee-menu-toolbar">
        <div className="ee-menu-search">
          <span>⌕</span>
          <input
            type="search"
            placeholder="Search your favourite dish..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <button
          className="ee-cart-toggle"
          onClick={() => setShowCart(!showCart)}
        >
          <span>♧</span>
          My Selection
          <b>{cartCount}</b>
        </button>
      </section>

      <section className="ee-menu-layout">
        <aside className="ee-category-sidebar">
          <span className="ee-sidebar-title">EXPLORE CATEGORIES</span>

          {categories.map((category) => (
            <button
              key={category}
              className={
                activeCategory === category ? "ee-category active" : "ee-category"
              }
              onClick={() => setActiveCategory(category)}
            >
              <span>{category}</span>
              <span>↗</span>
            </button>
          ))}
        </aside>

        <div className="ee-menu-results">
          <div className="ee-results-heading">
            <div>
              <span className="ee-eyebrow ee-dark-eyebrow">
                HANDCRAFTED WITH LOVE
              </span>
              <h3>{activeCategory === "All" ? "Explore Our Dishes" : activeCategory}</h3>
            </div>
            <span className="ee-results-count">
              {filteredItems.length} DISHES
            </span>
          </div>

          {filteredItems.length > 0 ? (
            <div className="ee-food-grid">
              {filteredItems.map((item) => (
                <article className="ee-food-card" key={item.name}>
                  <div className="ee-food-image-wrap">
                    <img
                      src={`https://images.unsplash.com/${item.photo}?auto=format&fit=crop&w=700&q=85`}
                      alt={item.name}
                      loading="lazy"
                    />
                    <span className="ee-food-category">{item.category}</span>
                  </div>

                  <div className="ee-food-info">
                    <div className="ee-food-title-row">
                      <h4>{item.name}</h4>
                      <span className="ee-veg-mark" title="Vegetarian">●</span>
                    </div>
                    <p>{item.desc}</p>

                    <div className="ee-food-bottom">
                      <strong>{money(item.price)}</strong>

                      {cart[item.name] ? (
                        <div className="ee-quantity">
                          <button onClick={() => updateQuantity(item.name, -1)}>
                            −
                          </button>
                          <span>{cart[item.name]}</span>
                          <button onClick={() => updateQuantity(item.name, 1)}>
                            +
                          </button>
                        </div>
                      ) : (
                        <button
                          className="ee-add-button"
                          onClick={() => addToCart(item.name)}
                        >
                          + ADD
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="ee-no-results">
              <span>✦</span>
              <h3>No dishes found</h3>
              <p>Try searching with another dish name.</p>
              <button
                onClick={() => {
                  setSearch("");
                  setActiveCategory("All");
                }}
              >
                View All Dishes
              </button>
            </div>
          )}
        </div>
      </section>

      {showCart && (
        <div
          className="ee-cart-backdrop"
          onClick={() => setShowCart(false)}
        >
          <aside
            className="ee-cart-panel"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="ee-cart-heading">
              <div>
                <span className="ee-eyebrow ee-dark-eyebrow">YOUR SELECTION</span>
                <h3>Booking Summary</h3>
              </div>
              <button onClick={() => setShowCart(false)}>✕</button>
            </div>

            {cartItems.length ? (
              <>
                <div className="ee-cart-items">
                  {cartItems.map((item) => (
                    <div className="ee-cart-item" key={item.name}>
                      <div>
                        <h4>{item.name}</h4>
                        <span>{money(item.price)} each</span>
                      </div>
                      <div className="ee-quantity">
                        <button onClick={() => updateQuantity(item.name, -1)}>
                          −
                        </button>
                        <span>{cart[item.name]}</span>
                        <button onClick={() => updateQuantity(item.name, 1)}>
                          +
                        </button>
                      </div>
                      <strong>{money(item.price * cart[item.name])}</strong>
                    </div>
                  ))}
                </div>

                <div className="ee-cart-total">
                  <span>Total Amount</span>
                  <strong>{money(total)}</strong>
                </div>

                <p className="ee-cart-note">
                  Final pricing and availability will be confirmed by the restaurant.
                </p>

                <button className="ee-book-button" onClick={handleBooking}>
                  SEND ENQUIRY ON WHATSAPP ↗
                </button>

                <button
                  className="ee-clear-button"
                  onClick={() => setCart({})}
                >
                  Clear Selection
                </button>
              </>
            ) : (
              <div className="ee-empty-cart">
                <span>♧</span>
                <h3>Your selection is empty</h3>
                <p>Add some delicious dishes to get started.</p>
                <button onClick={() => setShowCart(false)}>
                  EXPLORE MENU
                </button>
              </div>
            )}
          </aside>
        </div>
      )}

      <section className="ee-menu-footer">
        <span>ELITE ESCAPE</span>
        <h2>Good Food. Beautiful Moments.</h2>
        <p>Where every meal becomes a memory.</p>
        <a href="#ee-food-menu">EXPLORE MENU ↑</a>
      </section>

      {cartCount > 0 && !showCart && (
        <button
          className="ee-floating-cart"
          onClick={() => setShowCart(true)}
        >
          MY SELECTION · {cartCount} ITEMS · {money(total)} ↗
        </button>
      )}
    </main>
  );
}
