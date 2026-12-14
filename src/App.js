import React, { useEffect } from "react";
import {
  HashRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

// Global CSS
import "./App.css";

// Header and Footer
import Header from "./Components/Header/Header";
import Footer from "./Components/Footer/Footer";
import FoodOrdersSection from "./Components/FoodOrdersSection/FoodOrdersSection";

// Website Pages

import Home from "./Pages/Home/Home";
import About from "./Pages/About/About";
import WhyChooseUs from "./Pages/Why Choose As/WhyChooseUsPage";
import Rooms from "./Pages/Rooms/Rooms";
import Menu from "./Pages/Menu/Menu";
import Facilities from "./Pages/Facilities/Facilities";
import Gallary from "./Pages/Gallary/Gallary";
import Testimonial from "./Pages/Testimonial/Testimonial";
import Faqs from "./Pages/Faq/Faqs";
import Contact from "./Pages/Contact/Contact";

// Scroll To Top Component
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [pathname]);

  return null;
}

// Main Website Layout
function AppLayout() {
  return (
    <>
      <ScrollToTop />

      {/* Website Header */}
      <Header />

      {/* Website Pages */}
      <main>
        <Routes>
          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/about"
            element={<About />}
          />

          <Route
            path="/why-choose-us"
            element={<WhyChooseUs />}
          />

          <Route
            path="/rooms"
            element={<Rooms />}
          />

          <Route
            path="/rooms/:roomId"
            element={<Rooms />}
          />

          <Route
            path="/menu"
            element={<Menu />}
          />

          <Route
            path="/facilities"
            element={<Facilities />}
          />

          <Route
            path="/gallery"
            element={<Gallary />}
          />

          <Route
            path="/testimonials"
            element={<Testimonial />}
          />

          <Route
            path="/faq"
            element={<Faqs />}
          />

          <Route
            path="/contact"
            element={<Contact />}
          />

          <Route
            path="/food-orders"
            element={<FoodOrdersSection />}
          />

          {/* Unknown URL - Home Page */}
          <Route
            path="*"
            element={<Home />}
          />
        </Routes>
      </main>

      {/* Website Footer */}
      <Footer />
    </>
  );
}

// Main App
export default function App() {
  return (
    <HashRouter>
      <AppLayout />
    </HashRouter>
  );
}