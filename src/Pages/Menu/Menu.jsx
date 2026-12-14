import React, { useEffect, useRef, useState } from "react";
import "./Menu.css";

const MENU_STOCK_API_URL = "http://localhost/elite_escape/api/menu_stock.php";
const WEBSITE_SUBMIT_API_URL = "http://localhost/elite_escape/api/website_submit.php";
const TABLES_API_URL = "http://localhost/elite_escape/api/get_tables.php";
const ROOMS_API_URL = "http://localhost/elite_escape/api/get_rooms.php";

const PHONE_REGEX = /^[6-9]\d{9}$/;

const DEFAULT_ROOMS = [
  "Room 101",
  "Room 102",
  "Room 103",
  "Room 104",
  "Room 105",
  "Room 106",
  "Room 107",
  "Room 108",
  "Room 109",
  "Room 110",
];

const DEFAULT_TABLES = [
  "Table 01",
  "Table 02",
  "Table 03",
  "Table 04",
  "Table 05",
  "Table 06",
  "Table 07",
  "Table 08",
  "Table 09",
  "Table 10",
];

const normalizePhone = (rawPhone) => {
  const digits = String(rawPhone || "").replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) return digits.slice(1);
  return digits.slice(0, 10);
};

const validatePhoneNumber = (rawPhone) => {
  const cleanDigits = normalizePhone(rawPhone);
  if (!cleanDigits) return "Mobile number is required (10 digits).";
  if (cleanDigits.length < 10) {
    return `${10 - cleanDigits.length} more digit(s) required (enter 10-digit Indian mobile number).`;
  }
  if (!PHONE_REGEX.test(cleanDigits)) {
    return "Enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.";
  }
  return "";
};

const parsePrice = (priceVal) => {
  const num = parseFloat(String(priceVal || "0").replace(/[^\d.]/g, ""));
  return Number.isFinite(num) ? num : 0;
};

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
  const [isClosing, setIsClosing] = useState(false);
  const [flipDirection, setFlipDirection] = useState("next");

  const [dbMenuMap, setDbMenuMap] = useState({});
  const [roomList, setRoomList] = useState(DEFAULT_ROOMS);
  const [tableList, setTableList] = useState(DEFAULT_TABLES);
  const [cart, setCart] = useState({});

  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [orderFeedback, setOrderFeedback] = useState(null);
  const [phoneError, setPhoneError] = useState("");
  const [phoneTouched, setPhoneTouched] = useState(false);
  const [orderForm, setOrderForm] = useState({
    order_type: "Room Service",
    target_number: DEFAULT_ROOMS[0],
    guest_name: "",
    guest_phone: "",
  });

  const touchStart = useRef({ x: 0, y: 0 });
  const didSwipe = useRef(false);
  const flipTimer = useRef(null);
  const closeTimer = useRef(null);
  const clickTimer = useRef(null);

  const currentMenu = menuData[currentIndex];

  useEffect(() => {
    return () => {
      window.clearTimeout(flipTimer.current);
      window.clearTimeout(closeTimer.current);
      window.clearTimeout(clickTimer.current);
    };
  }, []);

  useEffect(() => {
    const loadMenuStock = async () => {
      try {
        const res = await fetch(MENU_STOCK_API_URL);
        const data = await res.json();
        if (Array.isArray(data)) {
          const map = {};
          data.forEach((row) => {
            if (row?.item_name) {
              map[row.item_name.trim().toLowerCase()] = {
                id: Number(row.id),
                price: Number(row.price),
                is_available: Number(row.is_available) === 1,
              };
            }
          });
          setDbMenuMap(map);
        }
      } catch (err) {
        console.error("Failed to load menu stock:", err);
      }
    };

    const loadRooms = async () => {
      try {
        const res = await fetch(ROOMS_API_URL);
        if (!res.ok) return;
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          const parsed = data
            .map((r) => (r.room_no ? `Room ${r.room_no}` : r.room_name || r.room_type || ""))
            .filter(Boolean);
          if (parsed.length > 0) setRoomList(parsed);
        }
      } catch {}
    };

    const loadTables = async () => {
      try {
        const res = await fetch(TABLES_API_URL);
        if (!res.ok) return;
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          const parsed = data
            .map((t) => t.table_name || t.table_no || t.name || "")
            .filter(Boolean);
          if (parsed.length > 0) setTableList(parsed);
        }
      } catch {}
    };

    loadMenuStock();
    loadRooms();
    loadTables();
  }, []);

  const getItemMeta = (item, categoryName) => {
    const normName = item.name.trim().toLowerCase();
    const dbMatch = dbMenuMap[normName];
    const fallbackPrice = parsePrice(item.price);
    const price = dbMatch && Number.isFinite(dbMatch.price) && dbMatch.price > 0
      ? dbMatch.price
      : fallbackPrice;
    const isAvailable = dbMatch ? dbMatch.is_available : true;
    const key = `${categoryName}::${item.name}`;

    return {
      key,
      menu_id: dbMatch?.id || null,
      name: item.name,
      price,
      isAvailable,
    };
  };

  const addToCart = (meta) => {
    if (!meta.isAvailable) return;
    setCart((prev) => {
      const existing = prev[meta.key];
      return {
        ...prev,
        [meta.key]: {
          key: meta.key,
          menu_id: meta.menu_id,
          name: meta.name,
          price: meta.price,
          qty: (existing?.qty || 0) + 1,
        },
      };
    });
  };

  const decreaseCartItem = (key) => {
    setCart((prev) => {
      const existing = prev[key];
      if (!existing || existing.qty <= 1) {
        const next = { ...prev };
        delete next[key];
        return next;
      }
      return {
        ...prev,
        [key]: {
          ...existing,
          qty: existing.qty - 1,
        },
      };
    });
  };

  const handlePhoneChange = (e) => {
    const nextValue = normalizePhone(e.target.value);
    setOrderForm((prev) => ({ ...prev, guest_phone: nextValue }));
    setPhoneTouched(true);
    setPhoneError(validatePhoneNumber(nextValue));
  };

  const handlePhoneBlur = (e) => {
    const nextValue = normalizePhone(e.target.value);
    setOrderForm((prev) => ({ ...prev, guest_phone: nextValue }));
    setPhoneTouched(true);
    setPhoneError(validatePhoneNumber(nextValue));
  };

  const cartList = Object.values(cart);
  const totalItemsCount = cartList.reduce((sum, item) => sum + item.qty, 0);
  const totalBill = cartList.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleConfirmOrder = async (e) => {
    e.preventDefault();
    if (cartList.length === 0) return;

    if (!orderForm.target_number.trim()) {
      setOrderFeedback({
        type: "error",
        message:
          orderForm.order_type === "Table Order"
            ? "Please select a Table from the list."
            : "Please select a Room from the list.",
      });
      return;
    }

    if (!orderForm.guest_name.trim()) {
      setOrderFeedback({ type: "error", message: "Please enter your name." });
      return;
    }

    const cleanPhone = normalizePhone(orderForm.guest_phone);
    const pError = validatePhoneNumber(cleanPhone);
    setPhoneTouched(true);
    setPhoneError(pError);
    if (pError) {
      setOrderFeedback({ type: "error", message: pError });
      return;
    }

    setSubmitting(true);
    setOrderFeedback(null);

    try {
      const response = await fetch(WEBSITE_SUBMIT_API_URL, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          form_type: "food_order",
          order_target: `${orderForm.order_type}: ${orderForm.target_number.trim()} (${orderForm.guest_name.trim()})`,
          guest_name: orderForm.guest_name.trim(),
          phone: cleanPhone,
          items: cartList.map((item) => ({
            menu_id: item.menu_id,
            item_name: item.name,
            price: item.price,
            qty: item.qty,
          })),
        }),
      });

      const data = await response.json();

      if (response.ok && data.success === true) {
        setOrderFeedback({
          type: "success",
          message: data.message || "Food order placed successfully!",
        });
        setCart({});
        setOrderForm({
          order_type: "Room Service",
          target_number: roomList[0] || "",
          guest_name: "",
          guest_phone: "",
        });
        setPhoneError("");
        setPhoneTouched(false);
      } else {
        setOrderFeedback({
          type: "error",
          message: data.message || "Order place nahi ho saka.",
        });
      }
    } catch {
      setOrderFeedback({
        type: "error",
        message: "XAMPP server se connect nahi ho pa raha. Apache aur MySQL check karein.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const openBook = (index = 0) => {
    if (isOpening || isClosing) return;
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

  const closeBookWithFlip = () => {
    if (isFlipping || isClosing) return;
    window.clearTimeout(flipTimer.current);
    window.clearTimeout(closeTimer.current);

    setFlipDirection("prev");
    setIsClosing(true);

    closeTimer.current = window.setTimeout(() => {
      setIsClosing(false);
      setIsBookOpen(false);
      setCurrentIndex(0);
    }, 450);
  };

  const changePage = (direction) => {
    if (isFlipping || isClosing) return;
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

  const handleSwipeStart = (e) => {
    if (e.pointerType !== "touch") return;
    touchStart.current = { x: e.clientX, y: e.clientY };
    didSwipe.current = false;
  };

  const handleSwipeEnd = (e) => {
    if (e.pointerType !== "touch") return;
    const dx = e.clientX - touchStart.current.x;
    const dy = e.clientY - touchStart.current.y;
    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy)) return;

    didSwipe.current = true;
    if (dx < 0) handleNext();
    else handlePrev();

    window.clearTimeout(clickTimer.current);
    clickTimer.current = window.setTimeout(() => {
      didSwipe.current = false;
    }, 500);
  };

  const handlePageClick = (direction) => {
    if (didSwipe.current) {
      didSwipe.current = false;
      window.clearTimeout(clickTimer.current);
      return;
    }

    // 1st page (index 0) ke left side page par click karne par flip animation ke saath book close hogi
    if (direction === "prev" && currentIndex === 0) {
      closeBookWithFlip();
      return;
    }

    if (direction === "next") handleNext();
    else handlePrev();
  };

  return (
    <main className="menu-page">
      <section className="menu-intro">
        <span className="menu-eyebrow">ELITE ESCAPE</span>
        <h1>Our Food Menu</h1>
        <p>Discover delicious flavours in every page.</p>
      </section>

      {!isBookOpen && (
        <section className="closed-book-area">
          <div className={`closed-book ${isOpening ? "cover-opening" : ""}`} onClick={() => openBook(0)}>
            <div className="closed-book-cover">
              <div className="cover-decoration cover-decoration-top">✦</div>
              <div className="cover-logo">ELITE ESCAPE</div>
              <div className="cover-line"></div>
              <h2>OUR FOOD MENU</h2>
              <p>A Taste of Excellence</p>
              <div className="cover-food-icon">🍽️</div>
              <div className="cover-bottom">HOTEL &amp; RESTAURANT</div>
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

          <p className="cover-hint">Click the book to explore our delicious menu</p>
        </section>
      )}

      {isBookOpen && (
        <section className="flipbook-wrapper">
          <div className="book-shell">
            <div
              className={`book-container ${isFlipping ? `flip-${flipDirection}` : ""} ${isClosing ? "closing-book" : ""}`}
            >
              <div
                className="book-left"
                onPointerDown={handleSwipeStart}
                onPointerUp={handleSwipeEnd}
                onPointerCancel={() => {
                  touchStart.current = { x: 0, y: 0 };
                }}
                onClick={() => handlePageClick("prev")}
                title={currentIndex === 0 ? "Click to flip & close menu" : "Swipe right for previous category"}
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
                <div className="left-page-number">{String(currentIndex * 2 + 1).padStart(2, "0")}</div>
              </div>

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
                  <span className="page-label">OUR SPECIAL SELECTION</span>
                  <h2 className="menu-category-title">{currentMenu.category}</h2>
                  <div className="menu-title-line"></div>

                  <ul className="menu-list">
                    {currentMenu.items.map((item, idx) => {
                      const meta = getItemMeta(item, currentMenu.category);
                      const inCartQty = cart[meta.key]?.qty || 0;

                      return (
                        <li className="menu-item" key={`${item.name}-${idx}`}>
                          <span className="item-name">{item.name}</span>
                          <span className="item-dots"></span>
                          <span className="item-price">₹{meta.price.toFixed(2)}</span>

                          <span
                            style={{ marginLeft: "10px", display: "inline-flex", alignItems: "center", gap: "6px" }}
                            onClick={(e) => e.stopPropagation()}
                          >
                            {!meta.isAvailable ? (
                              <span style={{ fontSize: "11px", color: "#c62828", fontWeight: 600 }}>
                                Out of Stock
                              </span>
                            ) : inCartQty === 0 ? (
                              <button
                                type="button"
                                onClick={() => addToCart(meta)}
                                style={{
                                  padding: "3px 9px",
                                  fontSize: "12px",
                                  borderRadius: "6px",
                                  border: "1px solid #8c6239",
                                  background: "#fcf9f2",
                                  color: "#2c1e16",
                                  fontWeight: 600,
                                  cursor: "pointer",
                                }}
                              >
                                + Add
                              </button>
                            ) : (
                              <>
                                <button
                                  type="button"
                                  onClick={() => decreaseCartItem(meta.key)}
                                  style={{
                                    padding: "2px 7px",
                                    fontSize: "12px",
                                    borderRadius: "5px",
                                    border: "1px solid #8c6239",
                                    background: "#fff",
                                    color: "#2c1e16",
                                    cursor: "pointer",
                                  }}
                                >
                                  -
                                </button>
                                <strong style={{ fontSize: "12px" }}>{inCartQty}</strong>
                                <button
                                  type="button"
                                  onClick={() => addToCart(meta)}
                                  style={{
                                    padding: "2px 7px",
                                    fontSize: "12px",
                                    borderRadius: "5px",
                                    border: "1px solid #8c6239",
                                    background: "#2c1e16",
                                    color: "#fcf9f2",
                                    cursor: "pointer",
                                  }}
                                >
                                  +
                                </button>
                              </>
                            )}
                          </span>
                        </li>
                      );
                    })}
                  </ul>

                  <div className="page-footer">
                    <span>Thank you for dining with us</span>
                    <span>{String(currentIndex * 2 + 2).padStart(2, "0")}</span>
                  </div>
                </div>
              </div>

              <div className="book-spine"></div>
            </div>
          </div>

          <p className="book-instruction">
            Swipe left or right on any page to turn the menu. Click + Add on dishes to order.
          </p>
        </section>
      )}

      <section className="bottom-menu-section">
        <div className="bottom-menu-heading">
          <span>ELITE ESCAPE</span>
          <h2>Explore Our Menu</h2>
          <p>Discover delicious food from all our special categories.</p>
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
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                >
                  VIEW MENU →
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {totalItemsCount > 0 && (
        <div
          style={{
            position: "fixed",
            bottom: "20px",
            left: "50%",
            transform: "translateX(-50%)",
            background: "#2c1e16",
            color: "#fcf9f2",
            padding: "12px 22px",
            borderRadius: "40px",
            boxShadow: "0 8px 24px rgba(0,0,0,0.28)",
            display: "flex",
            alignItems: "center",
            gap: "18px",
            zIndex: 999,
          }}
        >
          <span>
            <strong>{totalItemsCount} Item(s)</strong> • Bill: <strong>₹{totalBill.toFixed(2)}</strong>
          </span>
          <button
            type="button"
            onClick={() => {
              setOrderFeedback(null);
              setOrderModalOpen(true);
            }}
            style={{
              padding: "8px 16px",
              borderRadius: "20px",
              border: "none",
              background: "#e5b567",
              color: "#2c1e16",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Order Now →
          </button>
        </div>
      )}

      {orderModalOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.6)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "16px",
            zIndex: 1000,
          }}
          onClick={() => setOrderModalOpen(false)}
        >
          <div
            style={{
              background: "#fcf9f2",
              color: "#2c1e16",
              width: "100%",
              maxWidth: "460px",
              borderRadius: "14px",
              padding: "22px",
              border: "1px solid #dfcfae",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
              <div>
                <small style={{ color: "#8c6239", fontWeight: 700 }}>WEBSITE FOOD ORDER</small>
                <h3 style={{ margin: "2px 0 0" }}>Total Bill: ₹{totalBill.toFixed(2)}</h3>
              </div>
              <button
                type="button"
                onClick={() => setOrderModalOpen(false)}
                style={{ background: "none", border: "none", fontSize: "24px", cursor: "pointer", color: "#2c1e16" }}
              >
                &times;
              </button>
            </div>

            {orderFeedback && (
              <div
                style={{
                  padding: "10px 12px",
                  borderRadius: "8px",
                  marginBottom: "12px",
                  fontSize: "14px",
                  background: orderFeedback.type === "success" ? "#e8f5e9" : "#ffebee",
                  color: orderFeedback.type === "success" ? "#2e7d32" : "#c62828",
                }}
              >
                {orderFeedback.message}
              </div>
            )}

            {cartList.length > 0 && (
              <div
                style={{
                  background: "#f5ebd9",
                  padding: "10px 12px",
                  borderRadius: "8px",
                  marginBottom: "14px",
                  maxHeight: "140px",
                  overflowY: "auto",
                  fontSize: "14px",
                }}
              >
                {cartList.map((item) => (
                  <div
                    key={item.key}
                    style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}
                  >
                    <span>{item.qty}x {item.name}</span>
                    <strong>₹{(item.price * item.qty).toFixed(2)}</strong>
                  </div>
                ))}
              </div>
            )}

            <form onSubmit={handleConfirmOrder} noValidate style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <label style={{ display: "flex", flexDirection: "column", gap: "4px", fontSize: "14px" }}>
                Order Type
                <select
                  value={orderForm.order_type}
                  onChange={(e) => {
                    const nextType = e.target.value;
                    setOrderForm({
                      ...orderForm,
                      order_type: nextType,
                      target_number:
                        nextType === "Table Order"
                          ? (tableList[0] || "")
                          : (roomList[0] || ""),
                    });
                  }}
                  style={{ padding: "9px", borderRadius: "6px", border: "1px solid #c9b99a", background: "#fff" }}
                >
                  <option value="Room Service">Room Service</option>
                  <option value="Table Order">Table Order</option>
                </select>
              </label>

              <label style={{ display: "flex", flexDirection: "column", gap: "4px", fontSize: "14px" }}>
                {orderForm.order_type === "Room Service" ? "Room Number" : "Table Number"}
                <select
                  value={orderForm.target_number}
                  onChange={(e) => setOrderForm({ ...orderForm, target_number: e.target.value })}
                  style={{ padding: "9px", borderRadius: "6px", border: "1px solid #c9b99a", background: "#fff" }}
                  required
                >
                  <option value="">
                    {orderForm.order_type === "Room Service" ? "-- Select Room --" : "-- Select Table --"}
                  </option>
                  {(orderForm.order_type === "Room Service" ? roomList : tableList).map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </label>

              <label style={{ display: "flex", flexDirection: "column", gap: "4px", fontSize: "14px" }}>
                Your Name
                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={orderForm.guest_name}
                  onChange={(e) => setOrderForm({ ...orderForm, guest_name: e.target.value })}
                  style={{ padding: "9px", borderRadius: "6px", border: "1px solid #c9b99a", background: "#fff" }}
                  required
                />
              </label>

              <label style={{ display: "flex", flexDirection: "column", gap: "4px", fontSize: "14px" }}>
                Phone Number
                <input
                  type="tel"
                  name="guest_phone"
                  inputMode="numeric"
                  maxLength={10}
                  placeholder="9876543210"
                  value={orderForm.guest_phone}
                  onChange={handlePhoneChange}
                  onBlur={handlePhoneBlur}
                  aria-invalid={Boolean(phoneError)}
                  style={{
                    padding: "9px",
                    borderRadius: "6px",
                    border: phoneError ? "1.5px solid #c62828" : "1px solid #c9b99a",
                    background: "#fff",
                  }}
                  required
                />
                {phoneTouched && phoneError && (
                  <small style={{ color: "#c62828", fontSize: "12px", fontWeight: 500 }}>
                    {phoneError}
                  </small>
                )}
              </label>

              <button
                type="submit"
                disabled={submitting || cartList.length === 0}
                style={{
                  marginTop: "6px",
                  padding: "11px",
                  borderRadius: "8px",
                  border: "none",
                  background: "#2c1e16",
                  color: "#fcf9f2",
                  fontWeight: 700,
                  cursor: submitting ? "not-allowed" : "pointer",
                }}
              >
                {submitting ? "Placing Order..." : "Confirm Food Order"}
              </button>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}