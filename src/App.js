import React, { useEffect, Suspense, lazy } from "react";
import {
  HashRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

// Global CSS
import "./App.css";

// Header and Footer (Above-the-fold navigation ke liye eagerly loaded)
import Header from "./Components/Header/Header";
import Footer from "./Components/Footer/Footer";

// Lazy-loaded Components & Pages (Initial bundle size kam karne ke liye)
const FoodOrdersSection = lazy(
  () => import("./Components/FoodOrdersSection/FoodOrdersSection")
);

const Home = lazy(() => import("./Pages/Home/Home"));
const About = lazy(() => import("./Pages/About/About"));
const WhyChooseUs = lazy(
  () => import("./Pages/Why Choose As/WhyChooseUsPage")
);
const Rooms = lazy(() => import("./Pages/Rooms/Rooms"));
const Menu = lazy(() => import("./Pages/Menu/Menu"));
const Facilities = lazy(() => import("./Pages/Facilities/Facilities"));
const Gallary = lazy(() => import("./Pages/Gallary/Gallary"));
const Testimonial = lazy(() => import("./Pages/Testimonial/Testimonial"));
const Faqs = lazy(() => import("./Pages/Faq/Faqs"));
const Contact = lazy(() => import("./Pages/Contact/Contact"));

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

// Route Fallback Loader
function PageLoader() {
  return (
    <div
      style={{
        minHeight: "60vh",
        backgroundColor: "#fcf9f2",
      }}
      aria-hidden="true"
    />
  );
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
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />

            <Route path="/about" element={<About />} />

            <Route path="/why-choose-us" element={<WhyChooseUs />} />

            <Route path="/rooms" element={<Rooms />} />

            <Route path="/rooms/:roomId" element={<Rooms />} />

            <Route path="/menu" element={<Menu />} />

            <Route path="/facilities" element={<Facilities />} />

            <Route path="/gallery" element={<Gallary />} />

            <Route path="/testimonials" element={<Testimonial />} />

            <Route path="/faq" element={<Faqs />} />

            <Route path="/contact" element={<Contact />} />

            <Route path="/food-orders" element={<FoodOrdersSection />} />

            {/* Unknown URL - Home Page */}
            <Route path="*" element={<Home />} />
          </Routes>
        </Suspense>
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