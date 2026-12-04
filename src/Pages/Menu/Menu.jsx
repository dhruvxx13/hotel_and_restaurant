import React, { useState, useEffect, useRef, useMemo } from 'react';
import './Menu.css';

/* ==========================================================================
   EDITABLE DATA: DISHES & SPICES (10 Dishes with 3D Stage & ₹)
   ========================================================================== */
export const DISHES = [
  {
    id: 'biryani',
    word: 'Biryani',
    name: 'Dum',
    accent: 'Biryani',
    cat: 'Mains',
    desc: 'Aged basmati layered with saffron-steeped lamb, caramelized shallots, and mint under a sealed dough crust.',
    price: '₹550',
    tags: ['Signature', 'Slow-Cooked', 'GF'],
    hue: '#e0a24a',
    image: 'https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcRppwHel-An0vGmfyCOUOCIDm84TNHR_g3Isws8wy3hV1WYC2QcRB-IxV7i_Xk1vk_pK9WsV8P29RAmd8A',
  },
  {
    id: 'makhani',
    word: 'Makhani',
    name: 'Butter Chicken',
    accent: 'Makhani',
    cat: 'Mains',
    desc: 'Char-grilled heirloom chicken simmered in velvety San Marzano tomato gravy, cultured butter, and kasuri methi.',
    price: '₹490',
    tags: ['Chef’s Pride', 'Rich', 'GF'],
    hue: '#e4572e',
    image: 'https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcQPbJ20kXrc45eT6N2VSXmVHnl0ZpvOTIwTn4c0MII5uv40h3WnXXXtPh1HiAgPWKTBpjhQyzPcxeEGoV0',
  },
  {
    id: 'roganjosh',
    word: 'Rogan',
    name: 'Kashmiri Rogan',
    accent: 'Josh',
    cat: 'Mains',
    desc: 'Braised mountain goat slow-cooked with Kashmiri ratan jot, fennel, ginger, and aromatic whole spices.',
    price: '₹580',
    tags: ['Royal Recipe', 'Spicy', 'GF'],
    hue: '#c93b1e',
    image: 'https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcRgAIL0I57XqTiGhBgxuGOXnNRlC2Q1HvLXqOVJYWgFfVu8aeT_VWs8p8DhTaX0r5-3PzNALLJJtlUqPiE',
  },
  {
    id: 'prawns',
    word: 'Prawns',
    name: 'Tandoori',
    accent: 'Prawns',
    cat: 'Starters',
    desc: 'Jumbo coastal tiger prawns marinated in roasted ajwain, hung yogurt, and lime, blistered in the clay oven.',
    price: '₹620',
    tags: ['Coastal', 'Tandoor', 'GF'],
    hue: '#e86a33',
    image: 'https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcQ6jEVV53lquKVD9XfeBkEzcTM6XNdkjWcjPXQzmIsV2uNKNqUvdeY2LMRjO-XjmDVi1ymWF-VD2OpK3SM',
  },
  {
    id: 'seekh',
    word: 'Seekh',
    name: 'Lamb Seekh',
    accent: 'Kebab',
    cat: 'Starters',
    desc: 'Hand-minced mountain lamb skewered with roasted cumin, fresh coriander, ginger, and smoked over white oak.',
    price: '₹440',
    tags: ['Tandoor', 'Smoky', 'GF'],
    hue: '#d96b38',
    image: 'https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcSsqQNVJE4j7CfWJ-yzS_kgkprRmP6AJTclflzYLTcGF_7WqRDmn1V2WEzpt0ymVfDtIFVxaogAheKw71w',
  },
  {
    id: 'tikka',
    word: 'Tikka',
    name: 'Paneer',
    accent: 'Tikka',
    cat: 'Starters',
    desc: 'House-pressed cottage cheese marinated in hung yogurt, Kashmiri chili, and ajwain, blistered with charred peppers.',
    price: '₹360',
    tags: ['Vegetarian', 'Tandoor', 'GF'],
    hue: '#e87a24',
    image: 'https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcTUTPP4kk8gvAtL5Kn3FyViETwX-1lvu40OBjknSbLOhcc3PrbUQ0gU5oQo2HnnSx-EEYrqsG6rPTlKyAY',
  },
  {
    id: 'naan',
    word: 'Naan',
    name: 'Garlic Butter',
    accent: 'Naan',
    cat: 'Breads',
    desc: 'Leavened clay-oven flatbread brushed with roasted confit garlic ghee, flaky sea salt, and toasted nigella seeds.',
    price: '₹110',
    tags: ['Vegetarian', 'Freshly Baked'],
    hue: '#d4a359',
    image: 'https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcSTtKboocnYNPnqKRKrzbXKj977oeNfu7HdnJpwJVtD9bZMtITWC_MfKfE2q0T05OLBKVLpFz6sU26qISk',
  },
  {
    id: 'dal',
    word: 'Dal',
    name: 'Black Dal',
    accent: 'Makhani',
    cat: 'Sides',
    desc: 'Whole urad lentils simmered 24 hours over dying tandoor embers, finished with white butter and cream swirl.',
    price: '₹340',
    tags: ['24-Hour Simmer', 'Vegetarian', 'GF'],
    hue: '#a84a28',
    image: 'https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcSErK8C2Lk7RTXTGfw_UwCvqSSqERI39EXBukXP7n5SQ2GZ88hdRUB-bW-g3V5H5w7hvomXLPRSyZTsbwU',
  },
  {
    id: 'kulfi',
    word: 'Kulfi',
    name: 'Saffron',
    accent: 'Kulfi',
    cat: 'Desserts',
    desc: 'Dense, slow-reduced cardamom milk gelato infused with Pampore saffron threads, crushed pistachios, and rose petals.',
    price: '₹240',
    tags: ['Vegetarian', 'Cold', 'GF'],
    hue: '#f2b84b',
    image: 'https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcRMB651xxU2g8G5Hy3-uubS7ZU4jOzNJNqB8CA2HebdPuG_spqmeiHIzFk8P0npzXO7p6S9dGN8LOt8a6A',
  },
  {
    id: 'icecream',
    word: 'Gelato',
    name: 'Artisanal',
    accent: 'Ice Cream',
    cat: 'Desserts',
    desc: 'Hand-churned Madagascar vanilla bean and Belgian dark cocoa scoops served with roasted hazelnut praline.',
    price: '₹260',
    tags: ['Vegetarian', 'Chilled', 'GF'],
    hue: '#d99b52',
    image: 'https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcScfXjvHK8MKuvOWkOVSq9eUsvmSrY7dqqbBZPGlJ0mkWxE8tkQ63X3i75k6tp0pSkJ0gE5Vm_egZ-39ao',
  },
];

const SPICES = [
  {
    name: 'Pampore Saffron',
    origin: 'Kashmir Valley',
    note: 'Honeyed floral aroma, deep crimson-gold infusion.',
    colors: ['#e0a24a', '#e4572e', '#f5c767', '#8c2d19'],
  },
  {
    name: 'Tellicherry Pepper',
    origin: 'Malabar Coast',
    note: 'Extra-large berries roasted until woody, bright, and sharp.',
    colors: ['#3d2e24', '#8f6d4f', '#1c140f', '#c29258'],
  },
  {
    name: 'Green Cardamom',
    origin: 'Idukki Hills',
    note: 'Eucalyptus lift and sweet citrus oils released on stone.',
    colors: ['#7d9c5a', '#c5d68f', '#3b4f27', '#e0a24a'],
  },
  {
    name: 'Kashmiri Chili',
    origin: 'Srinagar',
    note: 'Vibrant ruby hue with gentle warmth and sun-dried fruit notes.',
    colors: ['#d63a22', '#e4572e', '#6e1409', '#f08243'],
  },
  {
    name: 'Black Cumin',
    origin: 'Himachal',
    note: 'Earthy, nutty, slightly smoky undertones toasted in cast iron.',
    colors: ['#59412c', '#9e764d', '#24180e', '#d1a36e'],
  },
  {
    name: 'Mace Blade',
    origin: 'Kerala',
    note: 'Lacy amber aril offering delicate nutmeg warmth and perfume.',
    colors: ['#d97b38', '#f0a868', '#7d3912', '#e0a24a'],
  },
  {
    name: 'Star Anise',
    origin: 'Eastern Himalayas',
    note: 'Sweet licorice depth that anchors long-simmered broths.',
    colors: ['#633219', '#a65e38', '#291207', '#d48c55'],
  },
];

const MARQUEE_WORDS = [
  'Ghee',
  'Kewra',
  'Saffron',
  'Tandoor',
  'Dum',
  'Cardamom',
  'Charcoal',
  'Kasuri',
];

const CATEGORIES = ['All', 'Starters', 'Mains', 'Breads', 'Sides', 'Desserts'];

const STORY_TEXT =
  'Before dawn breaks over the courtyard, our clay ovens are fed with seasoned white oak. Copper degs are sealed with hand-rolled dough, trapping steam, saffron, and marrow inside—because true flavor cannot be hurried; it must be coaxed one quiet hour at a time.';

/* ==========================================================================
   HELPER COMPONENT: LETTER-BY-LETTER REVEAL HEADING
   ========================================================================== */
function SplitHeading({ text, italicWord, className = '', triggerOnMount = false }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(triggerOnMount);

  useEffect(() => {
    if (triggerOnMount) return;
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [triggerOnMount]);

  let charIndex = 0;

  const renderChars = (str, isItalic = false) =>
    str.split('').map((ch, idx) => {
      const delay = charIndex * 0.032;
      charIndex += 1;
      return (
        <span
          key={`${isItalic ? 'i' : 'u'}-${idx}`}
          className={`ee-char ${isItalic ? 'ee-char--italic' : ''}`}
          style={{ transitionDelay: `${delay}s` }}
          aria-hidden="true"
        >
          {ch === ' ' ? '\u00A0' : ch}
        </span>
      );
    });

  return (
    <span
      ref={ref}
      className={`ee-split-heading ${visible ? 'is-visible' : ''} ${className}`}
      aria-label={`${text} ${italicWord || ''}`.trim()}
    >
      {renderChars(text, false)}
      {italicWord && (
        <>
          {' '}
          {renderChars(italicWord, true)}
        </>
      )}
    </span>
  );
}

/* ==========================================================================
   HELPER COMPONENT: 3D DISH PHOTOGRAPHY + FALLBACK
   ========================================================================== */
function DishArt({ dish, className = '' }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (dish.image && !imgFailed) {
    return (
      <div className={`ee-dish-art ee-dish-art--photo ${className}`}>
        <div className="ee-dish-3d-plate">
          <div className="ee-dish-photo-ring">
            <img
              src={dish.image}
              alt={`${dish.name} ${dish.accent}`}
              onError={() => setImgFailed(true)}
              loading="lazy"
            />
          </div>
          <div className="ee-dish-3d-rim" aria-hidden="true" />
        </div>
      </div>
    );
  }

  const label = `Top-down illustration of ${dish.name} ${dish.accent}`;

  return (
    <div className={`ee-dish-art ${className}`}>
      <div className="ee-dish-3d-plate">
        <svg viewBox="0 0 320 320" role="img" aria-label={label}>
          <defs>
            <radialGradient id={`ee-fallback-${dish.id}`} cx="45%" cy="45%" r="55%">
              <stop offset="0%" stopColor={dish.hue} />
              <stop offset="75%" stopColor="#3b2012" />
              <stop offset="100%" stopColor="#140b07" />
            </radialGradient>
          </defs>
          <circle cx="160" cy="160" r="134" fill="#1c1512" stroke="#b87a3d" strokeWidth="4" />
          <circle cx="160" cy="160" r="118" fill={`url(#ee-fallback-${dish.id})`} />
          <circle cx="160" cy="160" r="88" fill="none" stroke="#f4ead8" strokeWidth="1.5" strokeDasharray="6 8" opacity="0.4" />
        </svg>
      </div>
    </div>
  );
}

/* ==========================================================================
   MAIN EXPORTED COMPONENT
   ========================================================================== */
export default function Menu() {
  const stageRef = useRef(null);
  const storyRef = useRef(null);
  const reserveBtnRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [stageProgress, setStageProgress] = useState(0);
  const [storyProgress, setStoryProgress] = useState(0);

  const [activeSpice, setActiveSpice] = useState(0);
  const [selectedCat, setSelectedCat] = useState('All');
  const [hoveredDish, setHoveredDish] = useState(null);
  const [hoverPos, setHoverPos] = useState({ x: 0, y: 0 });
  const [reservedToast, setReservedToast] = useState(false);

  const rootRef = useRef(null);
  const mouseTarget = useRef({ x: 0, y: 0, nx: 0, ny: 0 });
  const mouseCurrent = useRef({ x: 0, y: 0, nx: 0, ny: 0 });

  const heroParticles = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        left: `${(i * 19 + 7) % 94}%`,
        delay: `${(i * 0.45) % 5}s`,
        duration: `${4 + (i % 4) * 1.3}s`,
        size: `${3 + (i % 4)}px`,
      })),
    []
  );

  const stageParticles = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        left: `${12 + ((i * 23) % 76)}%`,
        delay: `${(i * 0.38) % 4}s`,
        duration: `${3.5 + (i % 3) * 1.4}s`,
        isSteam: i % 3 === 0,
      })),
    []
  );

  const storyWords = useMemo(() => STORY_TEXT.split(' '), []);

  const filteredDishes = useMemo(() => {
    if (selectedCat === 'All') return DISHES;
    return DISHES.filter((d) => d.cat === selectedCat);
  }, [selectedCat]);

  /* ------------------------------------------------------------------------
     SCROLL LISTENER (rAF-throttled for pinned Stage & Story word reveal)
     ------------------------------------------------------------------------ */
  useEffect(() => {
    let ticking = false;

    const updateScroll = () => {
      const vh = window.innerHeight;

      if (stageRef.current) {
        const rect = stageRef.current.getBoundingClientRect();
        const totalScrollable = rect.height - vh;
        if (totalScrollable > 0) {
          const raw = -rect.top / totalScrollable;
          const clamped = Math.max(0, Math.min(1, raw));
          setStageProgress(clamped);

          const idx = Math.min(
            DISHES.length - 1,
            Math.floor(clamped * DISHES.length)
          );
          setActiveIndex(idx);
        }
      }

      if (storyRef.current) {
        const sRect = storyRef.current.getBoundingClientRect();
        const sTotal = sRect.height - vh;
        if (sTotal > 0) {
          const sRaw = -sRect.top / sTotal;
          setStoryProgress(Math.max(0, Math.min(1, sRaw)));
        }
      }

      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScroll);
        ticking = true;
      }
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  /* ------------------------------------------------------------------------
     MOUSE GLOW & 3D PARALLAX LOOP
     ------------------------------------------------------------------------ */
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const onMouseMove = (e) => {
      mouseTarget.current.x = e.clientX;
      mouseTarget.current.y = e.clientY;
      mouseTarget.current.nx = (e.clientX / window.innerWidth) * 2 - 1;
      mouseTarget.current.ny = (e.clientY / window.innerHeight) * 2 - 1;
    };

    let rafId;
    const animateMouse = () => {
      const lerp = 0.12;
      mouseCurrent.current.x += (mouseTarget.current.x - mouseCurrent.current.x) * lerp;
      mouseCurrent.current.y += (mouseTarget.current.y - mouseCurrent.current.y) * lerp;
      mouseCurrent.current.nx += (mouseTarget.current.nx - mouseCurrent.current.nx) * lerp;
      mouseCurrent.current.ny += (mouseTarget.current.ny - mouseCurrent.current.ny) * lerp;

      if (rootRef.current) {
        rootRef.current.style.setProperty('--mx', `${mouseCurrent.current.x}px`);
        rootRef.current.style.setProperty('--my', `${mouseCurrent.current.y}px`);
        rootRef.current.style.setProperty('--px', `${mouseCurrent.current.nx.toFixed(3)}`);
        rootRef.current.style.setProperty('--py', `${mouseCurrent.current.ny.toFixed(3)}`);
      }
      rafId = window.requestAnimationFrame(animateMouse);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    rafId = window.requestAnimationFrame(animateMouse);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  /* ------------------------------------------------------------------------
     MAGNETIC BUTTON HANDLERS
     ------------------------------------------------------------------------ */
  const handleMagneticMove = (e) => {
    const btn = reserveBtnRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    btn.style.transform = `translate3d(${dx * 0.25}px, ${dy * 0.35}px, 18px)`;
  };

  const handleMagneticLeave = () => {
    if (reserveBtnRef.current) {
      reserveBtnRef.current.style.transform = 'translate3d(0px, 0px, 0px)';
    }
  };

  const scrollToDish = (idx) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const totalScrollable = rect.height - window.innerHeight;
    const targetScroll = sectionTop + ((idx + 0.15) / DISHES.length) * totalScrollable;
    window.scrollTo({ top: targetScroll, behavior: 'smooth' });
  };

  const currentDish = DISHES[activeIndex];
  const scrollRotation = (stageProgress * 120 - 20).toFixed(1);

  return (
    <div ref={rootRef} className="ee-menu-root">
      <div className="ee-cursor-glow" aria-hidden="true" />

      {/* ====================================================================
          1. HERO SECTION
          ==================================================================== */}
      <header className="ee-hero">
        <div className="ee-hero-plate ee-3d-plate-ring" aria-hidden="true">
          <svg viewBox="0 0 400 400">
            <circle cx="200" cy="200" r="185" fill="none" stroke="currentColor" strokeWidth="1" />
            <circle cx="200" cy="200" r="145" fill="none" stroke="currentColor" strokeWidth="0.75" strokeDasharray="4 8" />
            <circle cx="200" cy="200" r="95" fill="none" stroke="currentColor" strokeWidth="0.5" />
          </svg>
        </div>

        <div className="ee-particles" aria-hidden="true">
          {heroParticles.map((p, i) => (
            <span
              key={i}
              className="ee-ember"
              style={{
                left: p.left,
                animationDelay: p.delay,
                animationDuration: p.duration,
                width: p.size,
                height: p.size,
              }}
            />
          ))}
        </div>

        <div className="ee-hero-inner">
          <p className="ee-eyebrow">ELITE ESCAPE • CULINARY ATELIER</p>
          <h1 className="ee-hero-title">
            <SplitHeading text="The" italicWord="menu" triggerOnMount />
          </h1>
          <p className="ee-hero-sub">
            One dish per breath. Slow-fired over white oak, sealed in copper, and served at the peak of aroma.
          </p>
        </div>

        <div className="ee-scroll-cue" aria-hidden="true">
          <span>Scroll</span>
          <div className="ee-drip-line" />
        </div>
      </header>

      {/* ====================================================================
          2. INFINITE MARQUEE BAND
          ==================================================================== */}
      <div className="ee-marquee" aria-label="Signature ingredients">
        <div className="ee-marquee-track">
          {[...MARQUEE_WORDS, ...MARQUEE_WORDS].map((word, idx) => (
            <span key={idx} className="ee-marquee-item">
              <span className="ee-marquee-word">{word}</span>
              <span className="ee-marquee-star" aria-hidden="true">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* ====================================================================
          3. DISH STAGE ("ONE DISH PER BREATH" PINNED 3D SEQUENCE)
          ==================================================================== */}
      <section
        ref={stageRef}
        className="ee-stage-wrapper"
        style={{ height: `${DISHES.length * 100}vh` }}
        aria-label="Featured dishes showcase"
      >
        <div
          className="ee-stage-sticky"
          style={{
            '--dish-hue': currentDish.hue,
            '--scroll-rot': `${scrollRotation}deg`,
          }}
        >
          <div className="ee-stage-glow" aria-hidden="true" />

          <div className="ee-particles" aria-hidden="true">
            {stageParticles.map((p, i) => (
              <span
                key={i}
                className={p.isSteam ? 'ee-steam' : 'ee-ember'}
                style={{
                  left: p.left,
                  animationDelay: p.delay,
                  animationDuration: p.duration,
                }}
              />
            ))}
          </div>

          <div className="ee-stage-grid">
            {/* Left Column: Flipping 3D Number & Copy */}
            <div className="ee-stage-info">
              <div className="ee-stage-counter" aria-live="polite">
                <span key={currentDish.id} className="ee-counter-flip">
                  {String(activeIndex + 1).padStart(2, '0')}
                </span>
                <span className="ee-counter-total">
                  /{String(DISHES.length).padStart(2, '0')}
                </span>
              </div>

              <div key={`info-${currentDish.id}`} className="ee-stage-copy">
                <span className="ee-stage-cat">{currentDish.cat}</span>
                <h2 className="ee-stage-title">
                  {currentDish.name} <em>{currentDish.accent}</em>
                </h2>
                <p className="ee-stage-desc">{currentDish.desc}</p>

                <div className="ee-stage-meta">
                  <span className="ee-stage-price">{currentDish.price}</span>
                  <div className="ee-stage-tags">
                    {currentDish.tags.map((tag) => (
                      <span key={tag} className="ee-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Center Column: 3D Tilt + Floating Dish Photo */}
            <div className="ee-stage-center">
              <div key={`art-${currentDish.id}`} className="ee-dish-float-wrap">
                <div className="ee-dish-parallax">
                  <DishArt dish={currentDish} />
                </div>
              </div>
            </div>

            {/* Right Column: Mini Index Navigation */}
            <nav className="ee-stage-index" aria-label="Dish sequence navigation">
              {DISHES.map((d, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={d.id}
                    type="button"
                    className={`ee-index-btn ${isActive ? 'is-active' : ''}`}
                    onClick={() => scrollToDish(idx)}
                    aria-current={isActive ? 'step' : undefined}
                  >
                    <span className="ee-index-num">{String(idx + 1).padStart(2, '0')}</span>
                    <span className="ee-index-line" />
                    <span className="ee-index-label">{d.word}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Bottom Giant Gold-Gradient 3D Word */}
          <div className="ee-giant-word-wrap" aria-hidden="true">
            <div key={`word-${currentDish.id}`} className="ee-giant-word">
              {currentDish.word.split('').map((char, idx) => (
                <span
                  key={idx}
                  className="ee-giant-letter"
                  style={{ animationDelay: `${idx * 0.045}s` }}
                >
                  {char}
                </span>
              ))}
            </div>
          </div>

          <div className="ee-stage-progress" aria-hidden="true">
            <div
              className="ee-stage-progress-fill"
              style={{ transform: `scaleX(${stageProgress})` }}
            />
          </div>
        </div>
      </section>

      {/* ====================================================================
          4. STORY SECTION (PINNED WORD-BY-WORD LIGHT-UP)
          ==================================================================== */}
      <section ref={storyRef} className="ee-story-wrapper" aria-label="Culinary philosophy">
        <div className="ee-story-sticky">
          <div className="ee-story-container">
            <span className="ee-eyebrow">THE CRAFT OF PATIENCE</span>
            <p className="ee-story-text">
              {storyWords.map((word, idx) => {
                const threshold = idx / storyWords.length;
                const lit = storyProgress >= threshold * 0.92;
                return (
                  <span
                    key={idx}
                    className={`ee-story-word ${lit ? 'is-lit' : ''}`}
                  >
                    {word}{' '}
                  </span>
                );
              })}
            </p>
          </div>
        </div>
      </section>

      {/* ====================================================================
          5. SPICES SECTION
          ==================================================================== */}
      <section className="ee-spices" aria-label="House-toasted spices">
        <div className="ee-container">
          <h2 className="ee-section-heading">
            <SplitHeading text="Seven spices." italicWord="Toasted every morning." />
          </h2>

          <div className="ee-spices-layout">
            <ul className="ee-spice-list">
              {SPICES.map((spice, idx) => {
                const isSelected = idx === activeSpice;
                return (
                  <li key={spice.name}>
                    <button
                      type="button"
                      className={`ee-spice-item ${isSelected ? 'is-active' : ''}`}
                      onMouseEnter={() => setActiveSpice(idx)}
                      onFocus={() => setActiveSpice(idx)}
                      onClick={() => setActiveSpice(idx)}
                    >
                      <span className="ee-spice-num">0{idx + 1}</span>
                      <div className="ee-spice-main">
                        <span className="ee-spice-name">{spice.name}</span>
                        <span className="ee-spice-origin">{spice.origin}</span>
                      </div>
                      <p className="ee-spice-note">{spice.note}</p>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="ee-spice-orb-stage">
              <div
                className="ee-spice-orb"
                style={{
                  '--c1': SPICES[activeSpice].colors[0],
                  '--c2': SPICES[activeSpice].colors[1],
                  '--c3': SPICES[activeSpice].colors[2],
                  '--c4': SPICES[activeSpice].colors[3],
                }}
              >
                <div className="ee-spice-orb-spin" aria-hidden="true" />
                <div className="ee-spice-orb-core">
                  <span className="ee-spice-orb-origin">{SPICES[activeSpice].origin}</span>
                  <strong className="ee-spice-orb-title">{SPICES[activeSpice].name}</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          6. THE WHOLE TABLE (FULL MENU INDEX WITH 3D HOVER PREVIEW)
          ==================================================================== */}
      <section className="ee-table-section" aria-label="Full menu index">
        <div className="ee-container">
          <div className="ee-table-header">
            <h2 className="ee-section-heading">
              <SplitHeading text="The whole" italicWord="table." />
            </h2>

            <div className="ee-filter-bar" role="group" aria-label="Filter menu by category">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`ee-filter-pill ${selectedCat === cat ? 'is-active' : ''}`}
                  onClick={() => setSelectedCat(cat)}
                  aria-pressed={selectedCat === cat}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div
            className="ee-menu-rows"
            onMouseLeave={() => setHoveredDish(null)}
          >
            {filteredDishes.map((dish, idx) => (
              <div
                key={dish.id}
                className="ee-menu-row"
                onMouseEnter={(e) => {
                  setHoveredDish(dish);
                  setHoverPos({ x: e.clientX, y: e.clientY });
                }}
                onMouseMove={(e) => {
                  setHoverPos({ x: e.clientX, y: e.clientY });
                }}
              >
                <span className="ee-row-sweep" aria-hidden="true" />
                <span className="ee-row-num">
                  {String(idx + 1).padStart(2, '0')}
                </span>

                <div className="ee-row-thumb">
                  <DishArt dish={dish} />
                </div>

                <div className="ee-row-details">
                  <h3 className="ee-row-title">
                    {dish.name} <em>{dish.accent}</em>
                  </h3>
                  <p className="ee-row-desc">{dish.desc}</p>
                </div>

                <span className="ee-row-leader" aria-hidden="true" />
                <span className="ee-row-price">{dish.price}</span>
              </div>
            ))}
          </div>

          {/* Floating 3D Hover Dish Preview (Desktop) */}
          {hoveredDish && (
            <div
              className="ee-hover-preview"
              style={{
                transform: `translate3d(${hoverPos.x + 28}px, ${hoverPos.y - 95}px, 40px) rotateX(8deg) rotateY(-10deg)`,
              }}
              aria-hidden="true"
            >
              <DishArt dish={hoveredDish} />
              <span className="ee-preview-label">
                {hoveredDish.name} <em>{hoveredDish.accent}</em>
              </span>
            </div>
          )}

          {/* Magnetic CTA Button */}
          <div className="ee-cta-wrap">
            <button
              ref={reserveBtnRef}
              type="button"
              className="ee-magnetic-btn"
              onMouseMove={handleMagneticMove}
              onMouseLeave={handleMagneticLeave}
              onClick={() => setReservedToast((prev) => !prev)}
            >
              <span className="ee-btn-shine" aria-hidden="true" />
              <span className="ee-btn-text">Reserve a table</span>
            </button>
            {reservedToast && (
              <p className="ee-reserve-note" role="status">
                Concierge desk notified — evening seatings open from 6:30 PM at Elite Escape.
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}