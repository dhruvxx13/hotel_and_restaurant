import React, { useState, useEffect } from "react";
import "./Menu.css";

/* =================================
   MENU DISHES
================================= */

const dishes = [
  {
    id: 1,
    name: "Truffle Mushroom Pizza",
    category: "SIGNATURE PIZZA",
    price: 349,
    tag: "CHEF'S SPECIAL",
    description: "Wood-fired pizza topped with truffle sauce, fresh mushrooms and mozzarella cheese.",
    image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=900&q=85"
  },
  {
    id: 2,
    name: "Smoky Paneer Tikka",
    category: "INDIAN STARTER",
    price: 279,
    tag: "BESTSELLER",
    description: "Soft paneer cubes marinated in aromatic spices and grilled to perfection.",
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=900&q=85"
  },
  {
    id: 3,
    name: "Creamy Alfredo Pasta",
    category: "ITALIAN CLASSIC",
    price: 329,
    tag: "POPULAR",
    description: "Delicious pasta tossed in a rich and creamy Alfredo sauce.",
    image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=900&q=85"
  },
  {
    id: 4,
    name: "Royal Veg Thali",
    category: "INDIAN SPECIAL",
    price: 399,
    tag: "ROYAL CHOICE",
    description: "A traditional Indian platter featuring a selection of delicious dishes.",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=900&q=85"
  },
  {
    id: 5,
    name: "Crispy Mexican Burger",
    category: "GOURMET BURGER",
    price: 259,
    tag: "FAVOURITE",
    description: "A crispy veggie patty with fresh vegetables and a spicy Mexican sauce.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900&q=85"
  },
  {
    id: 6,
    name: "Chocolate Lava Cake",
    category: "SIGNATURE DESSERT",
    price: 199,
    tag: "SWEET SPECIAL",
    description: "A rich chocolate cake with a warm, soft chocolate centre.",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=900&q=85"
  },
  {
    id: 7,
    name: "Peri Peri French Fries",
    category: "CRISPY STARTER",
    price: 179,
    tag: "SPICY SPECIAL",
    description: "Golden crispy fries tossed with a delicious peri peri seasoning.",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=900&q=85"
  },
  {
    id: 8,
    name: "Malai Kofta Curry",
    category: "INDIAN MAIN COURSE",
    price: 329,
    tag: "CHEF'S SPECIAL",
    description: "Soft kofta dumplings served in a rich and creamy Indian gravy.",
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=900&q=85"
  },
  {
    id: 9,
    name: "Classic Margherita Pizza",
    category: "ITALIAN PIZZA",
    price: 299,
    tag: "CLASSIC FAVOURITE",
    description: "Classic pizza topped with fresh tomatoes, mozzarella and basil.",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=900&q=85"
  },
  {
    id: 10,
    name: "Sizzling Brownie",
    category: "HOT DESSERT",
    price: 249,
    tag: "MUST TRY",
    description: "Warm chocolate brownie served with a delicious dessert topping.",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=900&q=85"
  },
  {
    id: 11,
    name: "Mango Cheesecake",
    category: "SIGNATURE DESSERT",
    price: 229,
    tag: "SEASONAL SPECIAL",
    description: "Smooth and creamy cheesecake with a sweet mango topping.",
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=900&q=85"
  },
  {
    id: 12,
    name: "Veg Hakka Noodles",
    category: "CHINESE SPECIAL",
    price: 219,
    tag: "POPULAR",
    description: "Stir-fried noodles tossed with fresh vegetables and Chinese sauces.",
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=900&q=85"
  },
  {
    id: 13,
    name: "Strawberry Milkshake",
    category: "COLD BEVERAGE",
    price: 159,
    tag: "REFRESHING",
    description: "A chilled and creamy strawberry milkshake made with sweet strawberries.",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=900&q=85"
  },
  {
    id: 14,
    name: "Paneer Butter Masala",
    category: "INDIAN MAIN COURSE",
    price: 349,
    tag: "BESTSELLER",
    description: "Fresh paneer cooked in a rich tomato, butter and cream gravy.",
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=900&q=85"
  },
  {
    id: 15,
    name: "Royal Hyderabadi Veg Dum Biryani",
    category: "SIGNATURE BIRYANI",
    price: 329,
    tag: "CHEF'S SPECIAL",
    description: "Fragrant basmati rice layered with fresh vegetables, saffron and authentic Hyderabadi spices.",
    image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=900&q=85"
  },
  {
    id: 16,
    name: "Paneer Tikka Biryani",
    category: "PANEER SPECIAL BIRYANI",
    price: 349,
    tag: "BESTSELLER",
    description: "Aromatic basmati rice combined with smoky paneer tikka and traditional biryani masala.",
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=900&q=85"
  },
  {
    id: 17,
    name: "Gujarati Royal Thali",
    category: "GUJARATI THALI",
    price: 399,
    tag: "ROYAL CHOICE",
    description: "A traditional Gujarati feast with delicious curries, dal, kadhi, rotis, rice and accompaniments.",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=900&q=85"
  },
  {
    id: 18,
    name: "Punjabi Special Thali",
    category: "PUNJABI THALI",
    price: 449,
    tag: "POPULAR",
    description: "A rich Punjabi platter featuring paneer curry, dal makhani, naan, rice and tasty sides.",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900&q=85"
  },
  {
    id: 19,
    name: "Veg Dum Biryani",
    category: "INDIAN BIRYANI",
    price: 299,
    tag: "MUST TRY",
    description: "Slow-cooked basmati rice with fresh vegetables, herbs and aromatic Indian spices.",
    image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=900&q=85"
  }
];

/* =================================
   MENU COMPONENT
================================= */

function Menu() {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeDish = dishes[activeIndex];

  const nextDish = () => {
    setActiveIndex((prev) => (prev + 1) % dishes.length);
  };

  const prevDish = () => {
    setActiveIndex((prev) =>
      prev === 0 ? dishes.length - 1 : prev - 1
    );
  };

  const handleOrder = (dish) => {
    alert(`${dish.name} added to your order!`);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % dishes.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="rotunda-menu">

      {/* MAIN MENU SLIDER */}

      <section className="rotunda-hero">

        <div className="hero-overlay"></div>

        <div className="menu-heading">
          <span className="heading-small">
            AN EXPERIENCE OF FINE DINING
          </span>

          <h1>
            A world of <span>FLAVOUR</span>
          </h1>

          <p>
            Discover extraordinary dishes, crafted with passion
            and served with love.
          </p>
        </div>

        <div className="food-showcase">

          {/* LEFT DETAILS */}

          <div className="dish-details">

            <span className="dish-number">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(dishes.length).padStart(2, "0")}
            </span>

            <div className="dish-line"></div>

            <span className="dish-category">
              {activeDish.category}
            </span>

            <h2>{activeDish.name}</h2>

            <p className="dish-description">
              {activeDish.description}
            </p>

            <span className="dish-tag">
              ✦ {activeDish.tag}
            </span>

            <div className="dish-bottom">
              <h3>₹{activeDish.price}</h3>

              <button onClick={() => handleOrder(activeDish)}>
                ADD TO ORDER <span>↗</span>
              </button>
            </div>

          </div>

          {/* CENTER FOOD IMAGE */}

          <div className="platter-area">

            <div className="platter-glow"></div>

            <div className="platter">
              <div className="platter-inner">
                <img
                  key={activeDish.id}
                  src={activeDish.image}
                  alt={activeDish.name}
                  className="main-dish-image"
                />
              </div>
            </div>

            <div className="platter-stand"></div>
            <div className="platter-base"></div>

            <span className="floating-star star-one">✦</span>
            <span className="floating-star star-two">✧</span>

          </div>

          {/* RIGHT SIDE PREVIEWS */}

          <div className="dish-preview-list">

            {dishes.map((dish, index) => (
              <button
                key={dish.id}
                className={`preview-item ${
                  activeIndex === index ? "selected" : ""
                }`}
                onClick={() => setActiveIndex(index)}
                aria-label={`Show ${dish.name}`}
              >
                <img src={dish.image} alt={dish.name} />
              </button>
            ))}

          </div>

        </div>

        {/* SLIDER FOOTER */}

        <div className="slider-footer">

          <div className="slider-counter">
            <span>
              {String(activeIndex + 1).padStart(2, "0")}
            </span>

            <div className="progress-track">
              <div
                className="progress-fill"
                style={{
                  width: `${((activeIndex + 1) / dishes.length) * 100}%`
                }}
              ></div>
            </div>

            <span>
              {String(dishes.length).padStart(2, "0")}
            </span>
          </div>

          <div className="slider-controls">
            <button onClick={prevDish}>←</button>
            <button onClick={nextDish}>→</button>
          </div>

          <span className="slider-caption">
            DISCOVER OUR SIGNATURE COLLECTION
          </span>

        </div>

      </section>

      {/* =================================
          ALL MENU ITEMS BELOW SLIDER
      ================================= */}

      <section className="all-menu-section">

        <div className="all-menu-heading">
          <span>EXPLORE OUR COLLECTION</span>

          <h2>
            Our <strong>Delicious Menu</strong>
          </h2>

          <p>
            Discover our carefully prepared selection of signature dishes.
          </p>
        </div>

        <div className="menu-category-title">
          <h3>All Our Dishes</h3>
          <span>{dishes.length} Delicious Items</span>
        </div>

        <div className="all-menu-grid">

          {dishes.map((dish) => (
            <div className="menu-card" key={dish.id}>

              <div className="menu-card-image">
                <img src={dish.image} alt={dish.name} />

                <span className="menu-card-tag">
                  {dish.tag}
                </span>
              </div>

              <div className="menu-card-content">

                <span className="menu-card-category">
                  {dish.category}
                </span>

                <h3>{dish.name}</h3>

                <p>{dish.description}</p>

                <div className="menu-card-bottom">
                  <strong>₹{dish.price}</strong>

                  <button onClick={() => handleOrder(dish)}>
                    ADD +
                  </button>
                </div>

              </div>

            </div>
          ))}

        </div>

      </section>

    </div>
  );
}

export default Menu;