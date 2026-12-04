import React, { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";
import "./ScrollToTopButton.css";

export default function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  // Apna WhatsApp number yahan dalein (91 + 10-digit number)
  const phoneNumber = "919876543210";
  const defaultMessage = encodeURIComponent(
    "Hello Elite Escape Hotel & Restaurant! I would like to inquire about room booking / dining."
  );

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 250) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      {visible && (
        <button
          onClick={scrollToTop}
          className="elite-scroll-left-btn"
          aria-label="Scroll to top"
          title="Back to Top"
        >
          <ArrowUp size={20} strokeWidth={2.5} />
        </button>
      )}

      <a
        href={`https://wa.me/${phoneNumber}?text=${defaultMessage}`}
        target="_blank"
        rel="noopener noreferrer"
        className="elite-whatsapp-btn"
        aria-label="Chat on WhatsApp"
        title="Chat with us on WhatsApp"
      >
        <svg
          viewBox="0 0 32 32"
          width="28"
          height="28"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.256.59 4.46 1.71 6.404L3.09 29.06l6.834-1.792a12.74 12.74 0 0 0 6.08 1.544h.006c7.058 0 12.798-5.74 12.798-12.8 0-3.42-1.332-6.636-3.75-9.054A12.716 12.716 0 0 0 16.004 3.2zm0 23.452h-.004a10.62 10.62 0 0 1-5.414-1.482l-.388-.23-4.056 1.064 1.082-3.954-.254-.404a10.594 10.594 0 0 1-1.626-5.646c0-5.868 4.774-10.642 10.646-10.642 2.842 0 5.514 1.108 7.522 3.118a10.573 10.573 0 0 1 3.116 7.528c0 5.868-4.776 10.648-10.644 10.648zm5.838-7.972c-.32-.16-1.894-.934-2.188-1.04-.294-.108-.508-.16-.722.16-.214.32-.828 1.04-1.014 1.254-.186.214-.374.24-.694.08-.32-.16-1.352-.498-2.576-1.59-.952-.85-1.596-1.898-1.782-2.218-.186-.32-.02-.494.14-.652.144-.144.32-.374.48-.56.16-.186.214-.32.32-.534.108-.214.054-.4-.026-.56-.08-.16-.722-1.738-.988-2.38-.26-.624-.524-.54-.722-.55l-.614-.01c-.214 0-.56.08-.854.4-.294.32-1.122 1.096-1.122 2.672 0 1.576 1.148 3.1 1.308 3.314.16.214 2.26 3.45 5.474 4.838.764.33 1.362.528 1.826.676.768.244 1.466.21 2.018.128.616-.092 1.894-.774 2.162-1.522.268-.748.268-1.388.188-1.522-.08-.134-.294-.214-.614-.374z" />
        </svg>
      </a>
    </>
  );
}