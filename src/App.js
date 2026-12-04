import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

// Components
import Navbar from "./Components/Navbar/Navbar";
import Footer from "./Components/Footer/Footer";
import ScrollToTopButton from "./Components/ScrollToTopButton/ScrollToTopButton";

// Pages
import HomePage from "./Pages/Home/Home";
import AboutPage from "./Pages/About/About";
import WhyChooseUsPage from "./Pages/Why Choose As/WhyChooseUsPage";
import FacilitiesPage from "./Pages/Facilities/Facilities";
import MenuPage from "./Pages/Menu/Menu";
import RoomsPage from "./Pages/Rooms/Rooms";
import GalleryPage from "./Pages/Gallary/Gallary";
import FaqsPage from "./Pages/Faq/Faqs";
import ContactPage from "./Pages/Contact/Contact";

function AutoScrollTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <AutoScrollTop />

      <div className="app-shell">
        <Navbar />

        <main className="app-main">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/facilities" element={<FacilitiesPage />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/rooms" element={<RoomsPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/faqs" element={<FaqsPage />} />
            <Route path="/why-choose-us" element={<WhyChooseUsPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>

        <ScrollToTopButton />
        <Footer />
      </div>
    </BrowserRouter>
  );
}