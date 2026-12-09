
/* =========================================
   ELITE ESCAPE - WEBSITE DATA
========================================= */

/* ========== IMAGES ========== */

export const images = {
  heroSlides: [
    'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1920&q=85',
    'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1920&q=85',
    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1920&q=85',
  ],

  hotel: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=85',
  room: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=85',
  suite: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=85',
  villa: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=85',
  familyRoom: 'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=1200&q=85',
  deluxeRoom: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1200&q=85',
  royalSuite: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=85',

  food: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1200&q=85',
  dining: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1400&q=85',
  pool: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=85',
  lounge: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1200&q=85',
  footerBg: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80',

  menuPhotos: {
    tandoori: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=85',
    paneerTikka: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=800&q=85',
    seekh: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=85',
    mains: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=85',
    dal: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=85',
    pasta: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=800&q=85',
    alfredo: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=800&q=85',
    lasagne: 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?auto=format&fit=crop&w=800&q=85',
    chinese: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=800&q=85',
    springRoll: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=85',
    morning: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=800&q=85',
    chai: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=800&q=85',
    desserts: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=800&q=85',
    chocTart: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=85',
    beverages: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=800&q=85',
    mangoDrink: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=85',
  },
};

/* ========== ROOMS ========== */

export const rooms = [
  {
    id: 'grand-heritage-suite',
    price: 12500,
    image: images.royalSuite,
    gallery: [images.royalSuite, images.suite, images.pool],
    size: '780 sq ft',
    maxGuests: 3,
    en: {
      name: 'Grand Heritage Suite',
      view: 'Garden & Courtyard View',
      shortDesc: 'A spacious suite designed for guests seeking extra space and a comfortable stay.',
      desc: 'Enjoy a relaxing stay with elegant furnishings, a spacious living lounge, comfortable bedding, and beautiful courtyard views.',
      amenities: ['King Bed', 'Private Balcony', 'Living Lounge', 'Modern Bathroom', 'Breakfast', 'Room Service'],
    },
  },
  {
    id: 'heritage-canopy-suite',
    price: 9500,
    image: images.suite,
    gallery: [images.suite, images.room, images.lounge],
    size: '580 sq ft',
    maxGuests: 2,
    en: {
      name: 'Heritage Canopy Suite',
      view: 'Garden View',
      shortDesc: 'A comfortable and elegant suite for couples and travellers.',
      desc: 'A relaxing room with a comfortable bed, elegant interiors, modern bathroom, and all essential amenities.',
      amenities: ['King Bed', 'Rain Shower', 'Tea & Coffee', 'Wi-Fi', 'Breakfast'],
    },
  },
  {
    id: 'courtyard-pool-villa',
    price: 18000,
    image: images.villa,
    gallery: [images.villa, images.pool, images.dining],
    size: '1,150 sq ft',
    maxGuests: 4,
    en: {
      name: 'Courtyard Pool Villa',
      view: 'Private Garden View',
      shortDesc: 'A private and spacious stay for families and special occasions.',
      desc: 'Enjoy a peaceful stay with spacious interiors, outdoor seating, comfortable bedrooms, and premium amenities.',
      amenities: ['Private Pool', 'Outdoor Dining', '2 Bedrooms', 'Breakfast', 'Room Service'],
    },
  },
  {
    id: 'garden-verandah-room',
    price: 6500,
    image: images.room,
    gallery: [images.room, images.hotel, images.lounge],
    size: '420 sq ft',
    maxGuests: 2,
    en: {
      name: 'Garden Verandah Room',
      view: 'Garden View',
      shortDesc: 'A bright and comfortable room for a peaceful stay.',
      desc: 'A welcoming room with comfortable bedding, modern facilities, and a relaxing atmosphere.',
      amenities: ['King Bed', 'Private Sit-out', 'Rain Shower', 'Breakfast'],
    },
  },
  {
    id: 'aravalli-family-room',
    price: 11000,
    image: images.familyRoom,
    gallery: [images.familyRoom, images.deluxeRoom, images.pool],
    size: '840 sq ft',
    maxGuests: 6,
    en: {
      name: '6 Bed AC Family Suite',
      view: 'Poolside Garden',
      shortDesc: 'A spacious room for families and groups travelling together.',
      desc: 'Comfortable family accommodation with multiple beds, bathrooms, seating space, and modern facilities.',
      amenities: ['Multiple Beds', 'Bathrooms', 'Pool Access', 'Family Seating', 'Smart TV & Wi-Fi'],
    },
  },
  {
    id: 'deluxe-courtyard-room',
    price: 5500,
    image: images.deluxeRoom,
    gallery: [images.deluxeRoom, images.room, images.hotel],
    size: '360 sq ft',
    maxGuests: 2,
    en: {
      name: 'Deluxe Courtyard Room',
      view: 'Courtyard View',
      shortDesc: 'A stylish and comfortable room for short stays.',
      desc: 'A well-designed room with comfortable bedding, modern amenities, and a peaceful atmosphere.',
      amenities: ['Queen Bed', 'Work Desk', 'Tea & Coffee', 'Breakfast'],
    },
  },
];

/* ========== PURE VEGETARIAN MENU ========== */

export const menuCategories = [
  {
    id: 'tandoori',
    en: 'Vegetarian Tandoori',
    image: images.menuPhotos.tandoori,
    items: [
      {
        id: 'paneer-tikka',
        price: 340,
        tagEn: "Chef's Signature",
        photo: images.menuPhotos.paneerTikka,
        en: {
          name: 'Smoked Paneer Tikka Angara',
          desc: 'Char-grilled cottage cheese marinated with roasted spices, hung curd, and fresh herbs.',
        },
      },
      {
        id: 'hara-bhara-seekh',
        price: 320,
        tagEn: 'Vegetarian Special',
        photo: images.menuPhotos.seekh,
        en: {
          name: 'Hara Bhara Vegetable Seekh',
          desc: 'Spinach, green peas, potatoes, and herbs grilled over charcoal.',
        },
      },
      {
        id: 'tandoori-mushroom',
        price: 360,
        tagEn: 'Tandoor Special',
        photo: images.menuPhotos.tandoori,
        en: {
          name: 'Tandoori Stuffed Mushroom',
          desc: 'Fresh mushrooms stuffed with spiced cottage cheese and roasted in a traditional clay tandoor.',
        },
      },
    ],
  },
  {
    id: 'mains',
    en: 'Indian Main Course',
    image: images.menuPhotos.mains,
    items: [
      {
        id: 'paneer-butter-masala',
        price: 420,
        tagEn: "Chef's Signature",
        photo: images.menuPhotos.paneerTikka,
        en: {
          name: 'Paneer Butter Masala',
          desc: 'Soft paneer cubes cooked in a rich tomato, butter, and cashew gravy.',
        },
      },
      {
        id: 'dal-makhani',
        price: 360,
        tagEn: 'House Favourite',
        photo: images.menuPhotos.dal,
        en: {
          name: 'Dal Makhani',
          desc: 'Black lentils slowly simmered with butter, cream, and aromatic Indian spices.',
        },
      },
      {
        id: 'veg-kolhapuri',
        price: 390,
        tagEn: 'Spicy Special',
        photo: images.menuPhotos.mains,
        en: {
          name: 'Veg Kolhapuri',
          desc: 'Fresh seasonal vegetables cooked in a flavourful traditional Kolhapuri masala.',
        },
      },
      {
        id: 'kaju-curry',
        price: 440,
        tagEn: 'Premium Special',
        photo: images.menuPhotos.dal,
        en: {
          name: 'Kaju Curry',
          desc: 'Roasted cashews cooked in a creamy onion, tomato, and aromatic spice gravy.',
        },
      },
    ],
  },
  {
    id: 'pasta',
    en: 'Pasta & Italian',
    image: images.menuPhotos.pasta,
    items: [
      {
        id: 'penne-arrabbiata',
        price: 320,
        tagEn: 'Vegetarian',
        photo: images.menuPhotos.pasta,
        en: {
          name: 'Penne Arrabbiata',
          desc: 'Italian penne pasta tossed in spicy tomato sauce, garlic, basil, and herbs.',
        },
      },
      {
        id: 'white-sauce-pasta',
        price: 360,
        tagEn: 'House Favourite',
        photo: images.menuPhotos.alfredo,
        en: {
          name: 'Creamy White Sauce Pasta',
          desc: 'Pasta tossed with creamy white sauce, fresh vegetables, and Italian herbs.',
        },
      },
      {
        id: 'veg-lasagne',
        price: 390,
        tagEn: 'Baked Special',
        photo: images.menuPhotos.lasagne,
        en: {
          name: 'Vegetable Lasagne',
          desc: 'Layers of pasta, fresh vegetables, tomato sauce, and vegetarian cheese baked to perfection.',
        },
      },
    ],
  },
  {
    id: 'chinese',
    en: 'Chinese & Oriental',
    image: images.menuPhotos.chinese,
    items: [
      {
        id: 'honey-chilli-potato',
        price: 280,
        tagEn: 'Crispy Special',
        photo: images.menuPhotos.springRoll,
        en: {
          name: 'Honey Chilli Potato',
          desc: 'Crispy potato fingers tossed with honey, chilli sauce, sesame, and spring onions.',
        },
      },
      {
        id: 'hakka-noodles',
        price: 290,
        tagEn: 'Street Favourite',
        photo: images.menuPhotos.chinese,
        en: {
          name: 'Veg Hakka Noodles',
          desc: 'Stir-fried noodles with fresh garden vegetables, soy sauce, and oriental spices.',
        },
      },
      {
        id: 'veg-spring-roll',
        price: 270,
        tagEn: 'Vegetarian',
        photo: images.menuPhotos.springRoll,
        en: {
          name: 'Crispy Vegetable Spring Rolls',
          desc: 'Golden fried rolls filled with seasoned cabbage, carrots, and fresh vegetables.',
        },
      },
    ],
  },
  {
    id: 'morning',
    en: 'Breakfast & Chai',
    image: images.menuPhotos.morning,
    items: [
      {
        id: 'masala-poha',
        price: 150,
        tagEn: 'Breakfast Special',
        photo: images.menuPhotos.morning,
        en: {
          name: 'Masala Poha',
          desc: 'Light and flavourful poha prepared with peanuts, curry leaves, and fresh lemon.',
        },
      },
      {
        id: 'veg-kachori',
        price: 180,
        tagEn: 'Indian Favourite',
        photo: images.menuPhotos.dal,
        en: {
          name: 'Vegetable Kachori',
          desc: 'Crispy stuffed kachori served with fresh mint and sweet tamarind chutney.',
        },
      },
      {
        id: 'kulhad-chai',
        price: 90,
        tagEn: 'Special Tea',
        photo: images.menuPhotos.chai,
        en: {
          name: 'Masala Kulhad Chai',
          desc: 'Freshly brewed Indian tea with ginger, cardamom, and aromatic spices.',
        },
      },
    ],
  },
  {
    id: 'desserts',
    en: 'Desserts & Sweets',
    image: images.menuPhotos.desserts,
    items: [
      {
        id: 'gulab-jamun',
        price: 140,
        tagEn: 'Indian Sweet',
        photo: images.menuPhotos.desserts,
        en: {
          name: 'Gulab Jamun',
          desc: 'Soft milk-solid dumplings soaked in warm cardamom and saffron sugar syrup.',
        },
      },
      {
        id: 'chocolate-tart',
        price: 220,
        tagEn: 'Chocolate Special',
        photo: images.menuPhotos.chocTart,
        en: {
          name: 'Chocolate Tart',
          desc: 'Rich chocolate filling in a crisp pastry shell with a smooth chocolate finish.',
        },
      },
      {
        id: 'ice-cream',
        price: 120,
        tagEn: 'Guest Favourite',
        photo: images.menuPhotos.desserts,
        en: {
          name: 'Vanilla Ice Cream',
          desc: 'Creamy vanilla ice cream served chilled with chocolate sauce.',
        },
      },
    ],
  },
  {
    id: 'beverages',
    en: 'Mocktails & Beverages',
    image: images.menuPhotos.beverages,
    items: [
      {
        id: 'mango-mint',
        price: 170,
        tagEn: 'Seasonal Special',
        photo: images.menuPhotos.mangoDrink,
        en: {
          name: 'Mango Mint Cooler',
          desc: 'Refreshing mango drink blended with fresh mint and lime.',
        },
      },
      {
        id: 'rose-lassi',
        price: 150,
        tagEn: 'Traditional Favourite',
        photo: images.menuPhotos.beverages,
        en: {
          name: 'Rose Lassi',
          desc: 'Fresh creamy yogurt blended with rose syrup and crushed pistachios.',
        },
      },
    ],
  },
];

/* ========== GALLERY ========== */

export const galleryItems = [
  {
    id: 'g1',
    category: 'spaces',
    image: images.pool,
    en: {
      title: 'Swimming Pool',
      caption: 'Relax and enjoy our refreshing pool area',
    },
  },
  {
    id: 'g2',
    category: 'rooms',
    image: images.suite,
    en: {
      title: 'Luxury Suite',
      caption: 'Comfortable interiors for a relaxing stay',
    },
  },
  {
    id: 'g3',
    category: 'dining',
    image: images.food,
    en: {
      title: 'Vegetarian Food',
      caption: 'Freshly prepared vegetarian specialities',
    },
  },
  {
    id: 'g4',
    category: 'dining',
    image: images.dining,
    en: {
      title: 'Restaurant Dining',
      caption: 'Enjoy delicious food with family and friends',
    },
  },
  {
    id: 'g5',
    category: 'rooms',
    image: images.villa,
    en: {
      title: 'Private Villa',
      caption: 'A peaceful and spacious accommodation',
    },
  },
  {
    id: 'g6',
    category: 'spaces',
    image: images.lounge,
    en: {
      title: 'Hotel Lounge',
      caption: 'Comfortable spaces to relax and unwind',
    },
  },
  {
    id: 'g7',
    category: 'rooms',
    image: images.royalSuite,
    en: {
      title: 'Grand Suite',
      caption: 'Elegant interiors and modern comfort',
    },
  },
  {
    id: 'g8',
    category: 'dining',
    image: images.menuPhotos.dal,
    en: {
      title: 'Indian Vegetarian Thali',
      caption: 'A delicious selection of Indian vegetarian dishes',
    },
  },
];

/* ========== WEBSITE CONTENT ========== */

export const siteData = {
  en: {
    brandName: 'Elite Escape',
    brandSub: 'HOTEL & RESTAURANT',

    nav: {
      home: 'Home',
      about: 'About',
      facilities: 'Facilities',
      menu: 'Menu',
      rooms: 'Rooms',
      gallery: 'Gallery',
      contact: 'Contact',
    },

    book: 'Book Now',

    hero: {
      eyebrow: 'Welcome to Elite Escape',
      headlineLead: 'Comfortable Stays &',
      headlineMid: 'Delicious Vegetarian Dining at',
      headlineAccent: 'Elite Escape',
      subtitle: 'Experience comfortable accommodation, warm hospitality, and delicious pure vegetarian food at Elite Escape Hotel & Restaurant, Mandvi.',
      primaryBtn: 'Book Your Stay',
      secondaryBtn: 'Explore Menu',
      stats: [
        { value: 'Comfort', label: 'Stay Experience' },
        { value: 'Pure Veg', label: 'Restaurant' },
        { value: '24/7', label: 'Guest Support' },
      ],
    },

    highlights: [
      {
        id: 'location',
        title: 'Convenient Location',
        desc: 'Enjoy a comfortable stay at Elite Escape Hotel & Restaurant in Mandvi, Gujarat.',
      },
      {
        id: 'restaurant',
        title: 'Pure Vegetarian Restaurant',
        desc: 'Enjoy delicious Indian, Chinese, Italian, and traditional vegetarian dishes prepared fresh.',
      },
      {
        id: 'rooms',
        title: 'Comfortable Rooms',
        desc: 'Relax in well-maintained rooms with comfortable interiors and essential amenities.',
      },
    ],

    experience: {
      eyebrow: 'Dining & Stay Experience',
      title: 'The Elite Escape Experience',
      p1: 'Elite Escape brings together comfortable accommodation, warm hospitality, and delicious vegetarian dining for families, couples, and travellers.',
      p2: 'Whether you are visiting for a relaxing stay or a family dinner, our team is here to make your experience comfortable and memorable.',
      cta: 'View Full Menu',
      badgeNum: '100%',
      badgeText: 'Pure Vegetarian Menu',
    },

    menuSection: {
      eyebrow: 'Fresh From Our Kitchen',
      title: 'Our Vegetarian Specialities',
      subtitle: 'Explore delicious vegetarian dishes prepared with fresh ingredients.',
      cta: 'Explore All Dishes',
    },

    roomsSection: {
      eyebrow: 'Comfortable Stay',
      title: 'Our Rooms & Suites',
      subtitle: 'Choose a comfortable room for your family holiday, business trip, or relaxing stay.',
      viewAll: 'View All Rooms',
      detailsBtn: 'View Room',
      fromPrefix: 'From',
      perNightSuffix: '/night',
    },

    availability: 'ROOM RESERVATION',
    plan: 'Check Room Availability',
    checkin: 'Check in',
    checkout: 'Check out',
    guests: 'Guests',
    guest: 'Guest',
    suiteLabel: 'Room preference',
    check: 'Check availability',
    bookingHint: 'Send your stay enquiry directly to our team.',
    bookingConfirmedTitle: 'Request Received',
    bookingConfirmedMsg: 'Your stay request has been recorded. Reference:',
    nightsLabel: 'nights',
    nightLabel: 'night',
    estimatedTotal: 'Estimated total',
    reserveNow: 'Request Reservation',
    holdConfirmed: 'Your stay request has been recorded. Our team will contact you to confirm.',

    about: {
      tag: 'About Us',
      title: 'Comfort, Hospitality & Good Food',
      titleEm: 'Welcome to Elite Escape.',
      p1: 'Elite Escape Hotel & Restaurant brings together comfortable accommodation and delicious vegetarian dining in Mandvi, Gujarat.',
      p2: 'Our aim is to provide guests with a pleasant stay, friendly service, and a memorable dining experience.',
      note: 'YOUR COMFORT IS OUR PRIORITY',
      stats: [
        { value: 'Comfort', label: 'Stay Experience' },
        { value: '100%', label: 'Pure Vegetarian Food' },
        { value: 'Friendly', label: 'Guest Service' },
      ],
      cta: 'Explore Our Rooms',
      features: [
        'Comfortable accommodation',
        'Warm hospitality',
        'Pure vegetarian dining',
      ],
    },

    whyChooseUs: {
      tag: 'Why Choose Us',
      title: 'A Comfortable Experience at Every Step',
      subtitle: 'Discover the reasons to choose Elite Escape Hotel & Restaurant.',
      items: [
        {
          num: '01',
          title: 'Comfortable Accommodation',
          desc: 'Well-maintained rooms designed to make your stay comfortable and relaxing.',
        },
        {
          num: '02',
          title: 'Pure Vegetarian Restaurant',
          desc: 'Enjoy a variety of delicious vegetarian dishes prepared fresh in our kitchen.',
        },
        {
          num: '03',
          title: 'Friendly Hospitality',
          desc: 'Our team works to make every guest feel welcome and comfortable.',
        },
        {
          num: '04',
          title: 'Family Friendly Experience',
          desc: 'A welcoming place for families, couples, travellers, and group visits.',
        },
      ],
    },

    rooms: {
      tag: 'Our Rooms',
      title: 'Comfortable Rooms & Suites',
      subtitle: 'Choose from our available room options for a pleasant stay.',
      perNight: '/night',
      selectSuite: 'Select & Check Dates',
      detailsBtn: 'Details',
      viewAll: 'View All Rooms',
    },

    menu: {
      tag: 'Pure Vegetarian Restaurant',
      title: 'Our Vegetarian Menu',
      subtitle: 'Explore delicious pure vegetarian dishes, fresh ingredients, and favourite flavours for every occasion.',
      reserveTitle: 'Reserve Your Table',
      reserveDesc: 'Visit our restaurant and enjoy delicious vegetarian food with your family and friends. Reserve your table in advance.',
      resDate: 'Date',
      resTime: 'Time slot',
      resGuests: 'Party size',
      resSeating: 'Seating preference',
      seatingOptions: [
        'Indoor Dining',
        'Family Seating',
        'Outdoor Seating',
        'Window Seating',
      ],
      resName: 'Guest name',
      resConfirmBtn: 'Confirm table request',
      resSuccess: 'Your table request has been recorded! Reference:',
    },

    facility: {
      tag: 'Facilities',
      title: 'Our Facilities & Services',
      subtitle: 'Enjoy comfortable accommodation, dining, and convenient guest services.',
      items: [
        {
          num: '01',
          title: 'Comfortable Rooms',
          desc: 'Clean and comfortable rooms for individuals, couples, and families.',
          hours: '24 Hours',
        },
        {
          num: '02',
          title: 'Pure Vegetarian Restaurant',
          desc: 'Enjoy a variety of freshly prepared vegetarian dishes.',
          hours: 'As Per Restaurant Timings',
        },
        {
          num: '03',
          title: 'Family Dining',
          desc: 'A welcoming dining environment for family meals and gatherings.',
          hours: 'As Per Restaurant Timings',
        },
        {
          num: '04',
          title: 'Event & Celebration Enquiries',
          desc: 'Contact our team for information about family functions and special occasions.',
          hours: 'By Reservation',
        },
        {
          num: '05',
          title: 'Guest Assistance',
          desc: 'Our team is available to help with guest enquiries and stay requirements.',
          hours: '24 Hours',
        },
        {
          num: '06',
          title: 'Parking Assistance',
          desc: 'Contact our team for information about available guest parking.',
          hours: 'As Available',
        },
      ],
    },

    gallery: {
      tag: 'Gallery',
      title: 'Glimpses of Elite Escape',
      subtitle: 'Explore our rooms, restaurant, food, and hotel spaces.',
      filters: [
        { id: 'all', label: 'All Spaces' },
        { id: 'rooms', label: 'Hotel & Rooms' },
        { id: 'dining', label: 'Restaurant & Food' },
        { id: 'spaces', label: 'Hotel Spaces' },
      ],
    },

    testimonial: {
      tag: 'Guest Stories',
      title: 'Words From Our Guests',
      subtitle: 'We value every guest and every experience shared with us.',
      quote: '“Your comfort and happiness matter to us.”',
      quoteSub: 'YOUR EXPERIENCE MATTERS',
      items: [
        {
          quote: '“A comfortable stay and friendly service. We enjoyed our visit.”',
          author: 'Guest',
          origin: 'Family Stay',
          rating: '5.0 ★',
        },
        {
          quote: '“The food was delicious and the dining experience was pleasant.”',
          author: 'Guest',
          origin: 'Restaurant Visit',
          rating: '5.0 ★',
        },
        {
          quote: '“A nice place to visit with family. The staff was helpful.”',
          author: 'Guest',
          origin: 'Family Visit',
          rating: '5.0 ★',
        },
      ],
    },

    faqs: {
      tag: 'FAQs',
      title: 'Frequently Asked Questions',
      subtitle: 'Find answers to common questions about your stay and dining.',
      items: [
        {
          q: 'What are the check-in and check-out times?',
          a: 'Please contact our hotel team for the latest check-in and check-out timings.',
        },
        {
          q: 'Is the restaurant pure vegetarian?',
          a: 'Yes, the menu displayed on this website is designed as a pure vegetarian menu.',
        },
        {
          q: 'Can families visit the restaurant?',
          a: 'Yes, families are welcome. You can contact our team for table reservation enquiries.',
        },
        {
          q: 'Can I book a room online?',
          a: 'You can submit a room enquiry through our booking page. Our team will contact you to confirm availability.',
        },
      ],
    },

    cta: {
      tag: 'WELCOME TO ELITE ESCAPE',
      title: 'Plan Your Stay With Us',
      subtitle: 'Enjoy a comfortable stay and delicious vegetarian dining at Elite Escape.',
      primaryBtn: 'Book a Room',
      secondaryBtn: 'Reserve a Table',
    },

    contact: {
      tag: 'Contact Us',
      title: 'Get In Touch',
      subtitle: 'For room bookings, restaurant enquiries, and other information, contact our team.',
      heading: 'Send Us a Message',
      text: 'Planning a stay, family dinner, or special visit? Get in touch with our team.',
      address: 'Address',
      addressText: 'City Centre2, Mandvi Highway, Mandvi, Gujarat 370465, India',
      email: 'Email',
      emailText: 'info@eliteescape.com',
      phoneLabel: 'Phone Number',
      phoneText: '+91 84909 91577 / +91 73599 73699',
      hours: 'Hours',
      hoursText: 'Please contact our team for current hotel and restaurant timings.',
      name: 'Name',
      emailLabel: 'Email',
      phoneInput: 'Phone Number',
      message: 'Message',
      send: 'Send Message',
      formNotice: 'Thank you! Your message has been received. Reference:',
      formDemo: 'Our team will get in touch regarding your enquiry.',
    },

    footer: {
      text: 'Elite Escape Hotel & Restaurant in Mandvi, Gujarat, welcomes guests for a comfortable stay and delicious pure vegetarian dining.',
      quickLinksTitle: 'Quick Links',
      contactTitle: 'Contact Us',
      address: 'City Centre2, Mandvi Highway, Mandvi, Gujarat 370465, India',
      phone1: '+91 84909 91577',
      phone2: '+91 73599 73699',
      email: 'info@eliteescape.com',
      rights: '© 2026 Elite Escape Hotel & Restaurant.',
      allRights: 'All rights reserved.',
    },
  },
};

/* Default export */

export default siteData;
