import React, { useEffect, useState } from 'react';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import { siteData } from './Pages/Data/siteData';
import Header from './Components/Header/Header';
import Footer from './Components/Footer/Footer';
import ScrollToTopButton from './Components/ScrollToTopButton/ScrollToTopButton';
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

function AppShell() {
  const [language, setLanguage] = useState('en');
  const t = siteData[language];
  const location = useLocation();

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace('#', '');
      const el = document.getElementById(targetId);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 60);
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [location.pathname, location.hash]);

  return (
    <>
      <Header language={language} setLanguage={setLanguage} t={t} />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home t={t} language={language} />} />
          <Route path="/about" element={<About t={t} standalone />} />
          <Route path="/why-choose-us" element={<WhyChooseUs t={t} standalone />} />
          <Route path="/rooms" element={<Rooms t={t} language={language} standalone />} />
          <Route path="/hotel" element={<Rooms t={t} language={language} standalone />} />
          <Route path="/menu" element={<Menu t={t} language={language} standalone />} />
          <Route path="/dining" element={<Menu t={t} language={language} standalone />} />
          <Route path="/facilities" element={<Facilities t={t} standalone />} />
          <Route path="/gallary" element={<Gallary t={t} language={language} standalone />} />
          <Route path="/gallery" element={<Gallary t={t} language={language} standalone />} />
          <Route path="/testimonials" element={<Testimonial t={t} standalone />} />
          <Route path="/faq" element={<Faqs t={t} standalone />} />
          <Route path="/contact" element={<Contact t={t} standalone />} />
          <Route path="*" element={<Home t={t} language={language} />} />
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