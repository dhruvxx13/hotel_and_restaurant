import React, { useEffect, useState } from 'react';
import './ScrollToTopButton.css';

export default function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 320);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {visible && (
        <button
          type="button"
          className="scroll-top-btn"
          aria-label="Scroll to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          ↑
        </button>
      )}

      <a
        href="https://wa.me/919829055192?text=Hello%20Elite%20Escape%2C%20I%20would%20like%20to%20book%20a%20stay."
        target="_blank"
        rel="noreferrer"
        className="whatsapp-fab"
        aria-label="Book Now via WhatsApp"
      >
        <span className="whatsapp-tooltip">Book Now via WhatsApp</span>
        <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" aria-hidden="true">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.12c-.24.68-1.42 1.3-1.97 1.38-.52.08-1.19.11-1.92-.12-.44-.14-1.01-.33-1.74-.64-3.07-1.32-5.07-4.41-5.22-4.61-.15-.21-1.25-1.66-1.25-3.17s.79-2.25 1.07-2.55c.28-.31.62-.38.82-.38.2 0 .41 0 .59.01.19.01.44-.07.69.53.25.6.86 2.1.94 2.25.08.15.13.33.03.54-.1.2-.15.33-.3.51-.15.18-.32.4-.46.54-.15.15-.31.32-.13.62.18.31.79 1.31 1.7 2.12 1.17 1.04 2.16 1.36 2.47 1.52.31.15.49.13.67-.08.18-.2.77-.9.98-1.21.21-.31.41-.26.69-.15.28.1 1.79.84 2.1 1 .31.15.51.23.59.36.07.12.07.72-.17 1.4z" />
        </svg>
      </a>
    </>
  );
}
