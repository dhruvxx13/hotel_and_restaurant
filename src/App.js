
import React, { useEffect } from 'react';
import {
  HashRouter,
  Route,
  Routes,
  useLocation
} from 'react-router-dom';

import { siteData } from './Pages/Data/siteData';

// Components
import Header from './Components/Header/Header';
import Footer from './Components/Footer/Footer';
import ScrollToTopButton from './Components/ScrollToTopButton/ScrollToTopButton';

// Pages
import Home from './Pages/Home/Home';
import About from './Pages/About/About';
import WhyChooseUs from './Pages/Why Choose As/WhyChooseUsPage';
import Rooms from './Pages/Rooms/Rooms';
import Menu from './Pages/Menu/Menu';
import Facilities from './Pages/Facilities/Facilities';
import Gallary from './Pages/Gallary/Gallary';
import Testimonial from './Pages/Testimonial/Testimonial';
import Faqs from './Pages/Faq/Faqs';
import Contact from './Pages/Contact/Contact';

// Booking Page
import Booking from './Pages/Booking/Booking';

function AppShell() {
  const language = 'en';
  const t = siteData[language];
  const location = useLocation();

  // Set website language
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  // Scroll to top when route changes
  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace('#', '');
      const el = document.getElementById(targetId);

      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth' });
        }, 60);

        return;
      }
    }

    window.scrollTo(0, 0);
  }, [location.pathname, location.hash]);

  return (
    <>
      <Header language={language} t={t} />

      <main id="main">
        <Routes>

          {/* HOME */}
          <Route
            path="/"
            element={<Home t={t} language={language} />}
          />

          {/* ABOUT */}
          <Route
            path="/about"
            element={<About t={t} standalone />}
          />

          {/* WHY CHOOSE US */}
          <Route
            path="/why-choose-us"
            element={<WhyChooseUs t={t} standalone />}
          />

          {/* ROOMS */}
          <Route
            path="/rooms"
            element={<Rooms t={t} language={language} standalone />}
          />

          <Route
            path="/hotel"
            element={<Rooms t={t} language={language} standalone />}
          />

          {/* MENU */}
          <Route
            path="/menu"
            element={<Menu t={t} language={language} standalone />}
          />

          <Route
            path="/dining"
            element={<Menu t={t} language={language} standalone />}
          />

          {/* FACILITIES */}
          <Route
            path="/facilities"
            element={<Facilities t={t} standalone />}
          />

          {/* GALLERY */}
          <Route
            path="/gallary"
            element={<Gallary t={t} language={language} standalone />}
          />

          <Route
            path="/gallery"
            element={<Gallary t={t} language={language} standalone />}
          />

          {/* BOOKING */}
          <Route
            path="/booking"
            element={<Booking t={t} standalone />}
          />

          {/* TESTIMONIAL */}
          <Route
            path="/testimonials"
            element={<Testimonial t={t} standalone />}
          />

          {/* FAQ */}
          <Route
            path="/faq"
            element={<Faqs t={t} standalone />}
          />

          {/* CONTACT */}
          <Route
            path="/contact"
            element={<Contact t={t} standalone />}
          />

          {/* PAGE NOT FOUND */}
          <Route
            path="*"
            element={<Home t={t} language={language} />}
          />

        </Routes>
      </main>

      <Footer t={t} />

      <ScrollToTopButton />
    </>
  );
}

export default function App() {
  return (
    <HashRouter>
      <AppShell />
    </HashRouter>
  );
}
