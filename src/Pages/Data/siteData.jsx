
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
    prawns: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=85',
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
      view: 'Aravalli & Courtyard View',
      shortDesc: 'Thoughtfully crafted for guests seeking extra space, arched sandstone balconies, and timeless royal comfort.',
      desc: 'Our Grand Heritage Suite pairs carved teak furnishings and hand-painted Rajasthani motifs with a spacious living lounge, deep soaking tub, and private balcony overlooking the Aravalli greens.',
      amenities: ['King Canopy Bed', 'Private Balcony', 'Living Lounge', 'Deep Soaking Tub', 'Artisan Breakfast', 'Butler Service'],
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
      view: 'Aravalli Ridge',
      shortDesc: 'Experience refined comfort in our Canopy Suite, designed for couples and travelers who appreciate quiet luxury.',
      desc: 'Generous sleeping quarters, four-poster teak bed, hand-loomed linens, rain shower, and arched windows framing peaceful hill views and evening lantern glow.',
      amenities: ['Four-Poster Bed', 'Rain Shower', 'Tea & Chai Bar', 'High-Speed Wi-Fi', 'Artisan Breakfast'],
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
      view: 'Private Plunge Garden',
      shortDesc: 'Designed for families and private retreats, featuring a heated plunge pool, outdoor dining alcove, and lush garden.',
      desc: 'A secluded sanctuary with a heated private plunge pool, outdoor stone dining alcove, bespoke Ayurvedic bath rituals, and complimentary airport chauffeur transfers.',
      amenities: ['Private Plunge Pool', 'Outdoor Dining', '2 Bedrooms', 'Airport Transfer', 'Artisan Breakfast'],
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
      view: 'Frangipani Courtyard',
      shortDesc: 'Sunlit sandstone room with hand-loomed cotton drapes, rain shower, and a serene morning tea verandah.',
      desc: 'Warm, inviting, and bathed in natural light, the Garden Verandah Room opens directly onto our frangipani courtyard for unhurried mornings with freshly brewed masala chai.',
      amenities: ['King Bed', 'Private Sit-out', 'Rain Shower', 'Artisan Breakfast'],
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
      shortDesc: 'Spacious interconnected heritage quarters built for families and groups traveling together in complete comfort.',
      desc: 'Two interconnecting bedrooms with plush bedding for up to six guests, dual en-suite bathrooms, dedicated lounge seating, and direct access to the heated courtyard pool.',
      amenities: ['Interconnecting Rooms', 'Dual Bathrooms', 'Pool Access', 'Family Dining Table', 'Smart TV & Wi-Fi'],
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
      view: 'Inner Sandstone Court',
      shortDesc: 'Crisp boutique comfort with handcrafted timber accents, plush bedding, and effortless access to dining.',
      desc: 'Ideal for short retreats and business-leisure stays, combining calm sandstone tones, modern workspace amenities, and complimentary morning breakfast.',
      amenities: ['Queen Bed', 'Work Desk', 'Espresso & Chai Kit', 'Artisan Breakfast'],
    },
  },
];

export const menuCategories = [
  {
    id: 'tandoori',
    en: 'Tandoori Khajana',
    image: images.menuPhotos.tandoori,
    items: [
      {
        price: 340,
        tagEn: "Chef's Signature",
        photo: images.menuPhotos.paneerTikka,
        en: {
          name: 'Smoked Paneer Tikka Angara',
          desc: 'Char-grilled cottage cheese marinated in roasted mathania chilli, hung curd, and carom seeds.',
        },
      },
      {
        price: 360,
        tagEn: 'Vegetarian',
        photo: images.menuPhotos.seekh,
        en: {
          name: 'Hara Bhara & Pistachio Seekh',
          desc: 'Tender spinach, green pea, and roasted pistachio skewers finished over glowing charcoal.',
        },
      },
      {
        price: 445,
        tagEn: 'Tandoor Special',
        photo: images.menuPhotos.tandoori,
        en: {
          name: 'Bhatti Murgh Malai',
          desc: 'Creamy cardamom and cashew marinated chicken skewers roasted in our clay tandoor.',
        },
      },
    ],
  },
  {
    id: 'mains',
    en: 'Royal Indian Mains',
    image: images.menuPhotos.dal,
    items: [
      {
        price: 575,
        tagEn: "Chef's Signature",
        photo: images.menuPhotos.mains,
        en: {
          name: 'Slow-Braised Laal Maas',
          desc: 'Heirloom Mathania chilli lamb curry cooked in clay pots, served with hand-rolled bajra rotis.',
        },
      },
      {
        price: 460,
        tagEn: 'Vegetarian',
        photo: images.menuPhotos.paneerTikka,
        en: {
          name: 'Smoked Paneer & Pistachio Korma',
          desc: 'Char-grilled cottage cheese medallions in a velvety cashew-saffron gravy with rosewater.',
        },
      },
      {
        price: 440,
        tagEn: 'Gluten-Free',
        photo: images.menuPhotos.dal,
        en: {
          name: '24-Hour Black Dal Elite',
          desc: 'Simmered overnight over charcoal embers with cultured white butter and toasted fenugreek.',
        },
      },
      {
        price: 490,
        tagEn: 'Coastal',
        photo: images.menuPhotos.prawns,
        en: {
          name: 'Malabar Peppercorn Prawns',
          desc: 'Pan-seared wild prawns glazed in coconut milk, curry leaf oil, and Tellicherry black pepper.',
        },
      },
    ],
  },
  {
    id: 'pasta',
    en: 'Artisan Pasta & Grill',
    image: images.menuPhotos.pasta,
    items: [
      {
        price: 380,
        tagEn: 'Vegetarian',
        photo: images.menuPhotos.pasta,
        en: {
          name: 'Penne Arrabbiata & Roasted Garlic',
          desc: 'Al dente Italian penne tossed in slow-simmered San Marzano tomato sauce, basil, and aged parmesan.',
        },
      },
      {
        price: 410,
        tagEn: 'House Favourite',
        photo: images.menuPhotos.alfredo,
        en: {
          name: 'Truffle Cream Tagliatelle',
          desc: 'Silky mushroom and black truffle cream pasta topped with toasted herb pangrattato.',
        },
      },
      {
        price: 395,
        tagEn: 'Baked Dish',
        photo: images.menuPhotos.lasagne,
        en: {
          name: 'Wood-Fired Vegetable Lasagne',
          desc: 'Layered zucchini, spinach, and ricotta baked under golden mozzarella and herb marinara.',
        },
      },
    ],
  },
  {
    id: 'chinese',
    en: 'Oriental Wok & Starters',
    image: images.menuPhotos.chinese,
    items: [
      {
        price: 320,
        tagEn: 'Vegetarian',
        photo: images.menuPhotos.springRoll,
        en: {
          name: 'Crispy Lotus Stem & Honey Chilli',
          desc: 'Crisp-fried lotus stem tossed with bell peppers, toasted sesame, and house chilli glaze.',
        },
      },
      {
        price: 310,
        tagEn: 'Street Classic',
        photo: images.menuPhotos.chinese,
        en: {
          name: 'Wok-Tossed Hakka Noodles',
          desc: 'Smoky high-flame noodles with julienned garden vegetables, soy reduction, and spring onion.',
        },
      },
      {
        price: 330,
        tagEn: 'Crispy Starter',
        photo: images.menuPhotos.springRoll,
        en: {
          name: 'Golden Spring Rolls & Manchurian',
          desc: 'Crisp vegetable spring rolls paired with spiced ginger-garlic vegetable dumplings.',
        },
      },
    ],
  },
  {
    id: 'morning',
    en: 'Morning & Chai',
    image: images.menuPhotos.morning,
    items: [
      {
        price: 275,
        tagEn: 'Vegetarian',
        photo: images.menuPhotos.morning,
        en: {
          name: 'Saffron & Cardamom Poha Bowl',
          desc: 'Flattened rice tossed with roasted peanuts, pomegranate, crisp curry leaves, and fresh lime.',
        },
      },
      {
        price: 360,
        tagEn: "Chef's Signature",
        photo: images.menuPhotos.dal,
        en: {
          name: 'Udaipur Kachori & Tamarind Glaze',
          desc: 'Crisp lentil-stuffed pastries with slow-simmered mint chutney and whipped spiced curd.',
        },
      },
      {
        price: 210,
        tagEn: 'Artisanal Brew',
        photo: images.menuPhotos.chai,
        en: {
          name: 'Smoked Ginger & Tulsi Kulhad Chai',
          desc: 'Single-estate Assam leaves brewed slowly with crushed cardamom, ginger, and organic jaggery.',
        },
      },
    ],
  },
  {
    id: 'desserts',
    en: 'Desserts & Elixirs',
    image: images.menuPhotos.desserts,
    items: [
      {
        price: 310,
        tagEn: 'Vegetarian',
        photo: images.menuPhotos.desserts,
        en: {
          name: 'Warm Ghevar & Rabri Mille-Feuille',
          desc: 'Crisp honeycomb disc layered with cardamom-infused thickened milk and toasted pistachios.',
        },
      },
      {
        price: 270,
        tagEn: 'House Favourite',
        photo: images.menuPhotos.chocTart,
        en: {
          name: 'Dark Chocolate & Cardamom Tart',
          desc: '70% single-origin dark ganache on spiced shortcrust with salted caramel.',
        },
      },
      {
        price: 230,
        tagEn: 'Zero-Proof',
        photo: images.menuPhotos.beverages,
        en: {
          name: 'Khus, Lime & Hibiscus Cooler',
          desc: 'Wild vetiver syrup shaken with hibiscus infusion, cold-pressed lime, and sparkling water.',
        },
      },
    ],
  },
  {
    id: 'beverages',
    en: 'Mocktails & Coolers',
    image: images.menuPhotos.beverages,
    items: [
      {
        price: 190,
        tagEn: 'Seasonal',
        photo: images.menuPhotos.mangoDrink,
        en: {
          name: 'Kesar Mango Mint Fizz',
          desc: 'Ripe orchard mango puree muddled with garden mint, lime zest, and sparkling tonic.',
        },
      },
      {
        price: 170,
        tagEn: 'Signature',
        photo: images.menuPhotos.beverages,
        en: {
          name: 'Rose & Cardamom Lassi',
          desc: 'Hand-churned farm yogurt finished with Damask rosewater and crushed pistachios.',
        },
      },
    ],
  },
];

export const galleryItems = [
  {
    id: 'g1',
    category: 'spaces',
    image: images.pool,
    en: { title: 'Sunlit Mineral Pool', caption: 'Heated courtyard pool framed by limestone arches' },
  },
  {
    id: 'g2',
    category: 'rooms',
    image: images.suite,
    en: { title: 'Heritage Canopy Suite', caption: 'Handcrafted teak furnishings & Aravalli views' },
  },
  {
    id: 'g3',
    category: 'dining',
    image: images.food,
    en: { title: 'Regional Spice Table', caption: 'Slow-simmered curries & stone-ground spices' },
  },
  {
    id: 'g4',
    category: 'dining',
    image: images.dining,
    en: { title: 'Candlelit Courtyard Dining', caption: 'Evening gatherings beneath warm lanterns' },
  },
  {
    id: 'g5',
    category: 'rooms',
    image: images.villa,
    en: { title: 'Courtyard Pool Villa', caption: 'Private plunge sanctuary for quiet mornings' },
  },
  {
    id: 'g6',
    category: 'spaces',
    image: images.lounge,
    en: { title: 'Limestone Verandah', caption: 'Dusk masala chai & garden breezes' },
  },
  {
    id: 'g7',
    category: 'rooms',
    image: images.royalSuite,
    en: { title: 'Grand Heritage Suite', caption: 'Carved wooden canopies and sandstone balconies' },
  },
  {
    id: 'g8',
    category: 'dining',
    image: images.menuPhotos.dal,
    en: { title: 'Royal Heritage Thali', caption: 'Seasonal platters crafted fresh in our kitchen' },
  },
];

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
      eyebrow: 'Udaipur Luxury Sanctuary',
      headlineLead: 'Timeless Heritage Stays &',
      headlineMid: 'Fine Dining at',
      headlineAccent: 'Elite Escape',
      subtitle: 'An intimate sanctuary of sandstone suites, open-fire culinary craft, and sunlit courtyards designed for effortless comfort across every season.',
      primaryBtn: 'Book Your Stay',
      secondaryBtn: 'Explore Menu',
      stats: [
        { value: '18', label: 'Heritage Suites' },
        { value: '4.9 ★', label: 'Guest Rating' },
        { value: '24/7', label: 'Concierge Care' },
      ],
    },

    highlights: [
      {
        id: 'location',
        title: 'Aravalli Foothills Setting',
        desc: 'Tucked along scenic Lakeview Road, minutes from Udaipur’s historic palaces, ghats, and peaceful lakes.',
      },
      {
        id: 'restaurant',
        title: 'Signature Multi-Cuisine Kitchen',
        desc: 'Authentic Rajasthani, North Indian tandoor, Oriental wok, and artisan continental plates crafted fresh daily.',
      },
      {
        id: 'rooms',
        title: 'Restorative Suites & Villas',
        desc: 'Hand-carved teak interiors, private plunge gardens, and warm hospitality tailored for families and couples.',
      },
    ],

    experience: {
      eyebrow: 'Culinary & Stay Craft',
      title: 'The Elite Escape Signature',
      p1: 'Every detail at Elite Escape reflects royal Indian warmth paired with contemporary ease. Dine beneath warm lantern arches on slow-simmered curries, smoky tandoor skewers, and seasonal desserts.',
      p2: 'Whether planning a weekend retreat, family celebration, or candlelit dinner, our courtyard spaces welcome you from sunrise breakfast to starlit supper.',
      cta: 'View Full Menu',
      badgeNum: '10+',
      badgeText: 'Years of Excellence',
    },

    menuSection: {
      eyebrow: 'Fresh From Our Kitchen',
      title: 'Curated Dish & Menu Showcase',
      subtitle: 'Browse signature dishes with photography or upload your own kitchen specials directly on the Menu page.',
      cta: 'Explore All Dishes & Upload Photos',
    },

    roomsSection: {
      eyebrow: 'Sanctuary Suites',
      title: 'Suites & Private Villas',
      subtitle: 'Each reservation includes morning artisan breakfast, evening masala chai ritual, and heated pool access.',
      viewAll: 'View All Rooms',
      detailsBtn: 'View Suite',
      fromPrefix: 'From',
      perNightSuffix: '/night',
    },

    availability: 'DIRECT SUITE RESERVATION',
    plan: 'Check Suite Availability',
    checkin: 'Check in',
    checkout: 'Check out',
    guests: 'Guests',
    guest: 'Guest',
    suiteLabel: 'Room preference',
    check: 'Check availability',
    bookingHint: 'Instant rate preview · Best available direct tariff with complimentary breakfast.',
    bookingConfirmedTitle: 'Availability Confirmed',
    bookingConfirmedMsg: 'Your selected room is available for these dates. Reference:',
    nightsLabel: 'nights',
    nightLabel: 'night',
    estimatedTotal: 'Estimated total (incl. breakfast & taxes)',
    reserveNow: 'Hold reservation',
    holdConfirmed: 'Provisional stay request saved locally! Our concierge team will reach out to confirm.',

    about: {
      tag: 'About Us',
      title: 'Heritage Warmth & Modern Comfort',
      titleEm: 'Crafted in Udaipur.',
      p1: 'Born in the quiet foothills of the Aravallis, Elite Escape brings together boutique residential warmth and refined multi-cuisine dining under one tranquil roof.',
      p2: 'Whether you arrive for a weekend sanctuary in our sandstone suites or an evening celebration around our courtyard dining room, every detail is shaped for lasting memories.',
      note: 'CRAFTED FOR QUIET LUXURY',
      stats: [
        { value: '18', label: 'Boutique Suites & Villas' },
        { value: '10+', label: 'Years of Hospitality' },
        { value: '100%', label: 'Fresh Seasonal Kitchen' },
      ],
      cta: 'Explore Our Rooms',
      features: ['Heritage architecture', 'Warm hospitality', 'Multi-cuisine dining'],
    },

    whyChooseUs: {
      tag: 'Why Choose Us',
      title: 'Hospitality Measured in Every Detail',
      subtitle: 'What sets an Elite Escape stay and dining experience apart.',
      items: [
        {
          num: '01',
          title: 'Private, Uncrowded Sanctuary',
          desc: 'With thoughtfully spaced suites and villas, our courtyards stay peaceful and service remains deeply personal.',
        },
        {
          num: '02',
          title: 'Hotel & Fine Dining Together',
          desc: 'Seamless transitions from poolside breakfasts to candlelit dinners with live acoustic evenings.',
        },
        {
          num: '03',
          title: 'Direct Booking Privileges',
          desc: 'Complimentary artisan breakfast, flexible early check-in when available, and evening masala chai service.',
        },
        {
          num: '04',
          title: 'Celebrations & Events',
          desc: 'Spacious banquet hall, manicured lawns, and bespoke catering setups for anniversaries, birthdays, and retreats.',
        },
      ],
    },

    rooms: {
      tag: 'Our Rooms',
      title: 'Heritage Rooms & Suites',
      subtitle: 'Each suite includes daily artisan breakfast, evening chai ritual, and courtyard pool access.',
      perNight: '/night',
      selectSuite: 'Select & Check Dates',
      detailsBtn: 'Details',
      viewAll: 'View All Rooms',
    },

    menu: {
      tag: 'Restaurant Menu',
      title: 'Our Menu Specialties',
      subtitle: 'Explore curated dishes with photography—or upload your own menu photos directly from any device.',
      reserveTitle: 'Reserve Your Table',
      reserveDesc: 'Lunch 12:30 – 15:30 · Dinner 19:00 – 23:00 · Courtyard & Indoor Dining',
      resDate: 'Date',
      resTime: 'Time slot',
      resGuests: 'Party size',
      resSeating: 'Seating preference',
      seatingOptions: ['Courtyard Garden', 'Candlelit Verandah', 'Chef’s Spice Counter', 'Private Alcove'],
      resName: 'Guest name',
      resConfirmBtn: 'Confirm table request',
      resSuccess: 'Table request confirmed! Reference:',
    },

    facility: {
      tag: 'Facilities',
      title: 'Events, Dining & Leisure',
      subtitle: 'Every space at Elite Escape is curated for celebrations, relaxation, and memorable dining.',
      items: [
        {
          num: '01',
          title: 'Heated Courtyard Pool',
          desc: 'Mineral-filtered pool framed by sandstone arches, loungers, and poolside botanical refreshments.',
          hours: '06:30 – 21:00',
        },
        {
          num: '02',
          title: 'Multi-Cuisine Restaurant',
          desc: 'Vibrant indoor and lantern-lit courtyard dining serving Rajasthani, North Indian, Oriental, and Italian specialties.',
          hours: '07:30 – 23:00',
        },
        {
          num: '03',
          title: 'Spacious Event Lawns',
          desc: 'Manicured celebration lawns ideal for receptions, anniversary dinners, and intimate gatherings.',
          hours: 'By Reservation',
        },
        {
          num: '04',
          title: 'A.C. Banquet Hall',
          desc: 'Climate-controlled heritage hall for birthday parties, corporate meetings, and family celebrations.',
          hours: 'By Reservation',
        },
        {
          num: '05',
          title: 'Aravalli Botanical Spa',
          desc: 'Traditional Ayurvedic therapies, warm herbal poultices, and serene garden treatment pavilions.',
          hours: '09:00 – 20:00',
        },
        {
          num: '06',
          title: 'Valet & EV Charging',
          desc: 'Spacious guest parking, private airport transfers, and fast EV charging bays for hassle-free arrival.',
          hours: '24 Hours',
        },
      ],
    },

    gallery: {
      tag: 'Gallery',
      title: 'Glimpses of Elite Escape',
      subtitle: 'Sunlit sandstone suites, lush garden walkways, and plates fresh from the open flame.',
      filters: [
        { id: 'all', label: 'All Spaces' },
        { id: 'rooms', label: 'Hotel & Rooms' },
        { id: 'dining', label: 'Restaurant & Food' },
        { id: 'spaces', label: 'Courtyard & Pool' },
      ],
    },

    testimonial: {
      tag: 'Guest Stories',
      title: 'Words From Those Who Stayed',
      subtitle: 'Memorable mornings, soulful dinners, and warm hospitality remembered long after checkout.',
      quote: '“The best moments are the ones you never want to leave.”',
      quoteSub: 'YOUR ESCAPE BEGINS HERE',
      items: [
        {
          quote: '“Waking up to birdsong on our private verandah and ending the night with slow-cooked Laal Maas under the courtyard lanterns was unforgettable.”',
          author: 'Aarav & Meera Kapoor',
          origin: 'Mumbai · Courtyard Pool Villa',
          rating: '5.0 ★',
        },
        {
          quote: '“Rarely do you find a boutique hotel where the restaurant feels just as special as the rooms. The evening kulhad chai ritual stole our hearts.”',
          author: 'Rohan Malhotra',
          origin: 'New Delhi · Heritage Canopy Suite',
          rating: '5.0 ★',
        },
        {
          quote: '“We hosted a 25-guest anniversary dinner in the garden alcove. Every detail—from floral lamps to the dessert tasting—was effortless.”',
          author: 'Ananya Deshmukh',
          origin: 'Bengaluru · Private Dining & Stay',
          rating: '4.9 ★',
        },
      ],
    },

    faqs: {
      tag: 'FAQs',
      title: 'Frequently Asked Questions',
      subtitle: 'Clear answers for planning your stay, dining table, or private celebration.',
      items: [
        {
          q: 'What are the standard check-in and check-out times?',
          a: 'Check-in begins at 14:00 and check-out is at 11:00. Early check-in or late check-out is gladly accommodated subject to suite availability.',
        },
        {
          q: 'Can non-resident guests dine at the Elite Escape restaurant?',
          a: 'Yes! Our multi-cuisine restaurant welcomes both in-house guests and reserved or walk-in visitors for breakfast, lunch, and dinner.',
        },
        {
          q: 'Are vegetarian and Jain-friendly options available?',
          a: 'Yes, we offer an extensive pure-craft vegetarian selection along with custom Jain and gluten-free preparations on request.',
        },
        {
          q: 'Do you host birthday parties, anniversaries, and family events?',
          a: 'Yes, our A.C. Banquet Hall and Event Lawns accommodate intimate celebrations and gatherings with customized menus.',
        },
      ],
    },

    cta: {
      tag: 'BEGIN YOUR ESCAPE',
      title: 'Ready for slow mornings and unforgettable evenings?',
      subtitle: 'Reserve your suite directly or book a table in our multi-cuisine restaurant.',
      primaryBtn: 'Book a Room',
      secondaryBtn: 'Reserve a Table',
    },

    contact: {
      tag: 'Contact Us',
      title: 'Get In Touch',
      subtitle: 'A question, a suite enquiry, or a celebration booking — our desk is here to help.',
      heading: 'Send Us a Message',
      text: 'Planning a weekend stay, family dinner, or celebration? Reach out to our hospitality desk directly or drop us a message below.',
      address: 'Address',
      addressText: 'Lakeview Road, Aravalli Foothills, Udaipur, Rajasthan 313001',
      email: 'Email',
      emailText: 'reservations@eliteescape.in',
      phoneLabel: 'Phone Number',
      phoneText: '+91 294 555 0192 / +91 98290 55192',
      hours: 'Hours',
      hoursText: 'Check-in 14:00 · Check-out 11:00 · Restaurant 07:30 – 23:00',
      name: 'Name',
      emailLabel: 'Email',
      phoneInput: 'Phone Number',
      message: 'Message',
      send: 'Send Message',
      formNotice: 'Thank you! Your message has been received. Reference:',
      formDemo: 'Our concierge responds promptly to all stay, dining, and event enquiries.',
    },

    footer: {
      text: 'A premier heritage hotel and multi-cuisine restaurant nestled in the Aravalli foothills of Udaipur, offering an unforgettable stay and dining experience.',
      quickLinksTitle: 'Quick Links',
      contactTitle: 'Contact Us',
      address: 'Lakeview Road, Aravalli Foothills, Udaipur, Rajasthan 313001',
      phone1: '+91 294 555 0192',
      phone2: '+91 98290 55192',
      email: 'reservations@eliteescape.in',
      rights: '© 2026 Elite Escape Hotel & Restaurant.',
      allRights: 'All rights reserved.',
    },
  },
};
