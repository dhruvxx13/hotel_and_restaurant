import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import BookingBar from '../../Components/BookingBar/BookingBar';
import { images } from '../Data/siteData';
import About from '../About/About';
import WhyChooseUs from '../Why Choose As/WhyChooseUsPage';
import Rooms from '../Rooms/Rooms';
import Menu from '../Menu/Menu';
import Facilities from '../Facilities/Facilities';
import Gallary from '../Gallary/Gallary';
import Testimonial from '../Testimonial/Testimonial';
import Faqs from '../Faq/Faqs';
import Cta from '../CTA/CTA';
import Contact from '../Contact/Contact';
import './Home.css';

export default function Home({ t, language }) {
  const [slideIndex, setSlideIndex] = useState(0);
  const slides = t.heroSlides;
  const activeSlide = slides[slideIndex] || slides[0];

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [slides.length]);

  const goPrev = () =>
    setSlideIndex((prev) => (prev - 1 + slides.length) % slides.length);
  const goNext = () => setSlideIndex((prev) => (prev + 1) % slides.length);

  return (
    <>
      <section
        id="home"
        className="hero"
        style={{ backgroundImage: `url('${images.heroSlides[slideIndex]}')` }}
      >
        <div className="wrap">
          <div className="hero-copy">
            <div className="eyebrow">{activeSlide.tag}</div>
            <h1>
              {activeSlide.line1}
              <br />
              {activeSlide.line2}
              <br />
              <em>{activeSlide.line3}</em>
            </h1>
            <p>{activeSlide.text}</p>
            <div className="hero-buttons">
              <Link className="btn light" to="/rooms">
                {t.explore} <span>↗</span>
              </Link>
              <Link className="btn outline" to="/menu">
                {t.discover} <span>↗</span>
              </Link>
            </div>
          </div>

          <div className="hero-controls">
            <button
              type="button"
              className="hero-arrow"
              onClick={goPrev}
              aria-label="Previous highlight"
            >
              ←
            </button>
            <div className="hero-index">
              <b>0{slideIndex + 1}</b> &nbsp;/&nbsp; 0{slides.length}
            </div>
            <button
              type="button"
              className="hero-arrow"
              onClick={goNext}
              aria-label="Next highlight"
            >
              →
            </button>
          </div>
        </div>
      </section>

      <BookingBar t={t} language={language} />
      <About t={t} standalone={false} />
      <WhyChooseUs t={t} standalone={false} />
      <Rooms t={t} language={language} standalone={false} />
      <Menu t={t} language={language} standalone={false} />
      <Facilities t={t} standalone={false} />
      <Gallary t={t} language={language} standalone={false} />
      <Testimonial t={t} standalone={false} />
      <Faqs t={t} standalone={false} />
      <Cta t={t} />
      <Contact t={t} standalone={false} />
    </>
  );
}