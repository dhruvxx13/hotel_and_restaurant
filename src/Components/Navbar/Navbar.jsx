
import React from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css';

export default function Navbar({ onNavigate }) {
  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Facilities', path: '/facilities' },
    { name: 'Menu', path: '/menu' },
    { name: 'Rooms', path: '/rooms' },
    { name: 'Why Choose Us', path: '/why-choose-us' },
    { name: 'FAQs', path: '/faq' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' }
  ];

  const whatsappNumber = '918320280558';

  const message = encodeURIComponent(
    'Hello Elite Escape! I want to make a booking inquiry. Please share the details.'
  );

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${message}`;

  return (
    <nav className="navbar">
      <div className="nav-links">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            onClick={onNavigate}
            className={({ isActive }) =>
              `nav-link ${isActive ? 'active' : ''}`
            }
          >
            {item.name}
          </NavLink>
        ))}
      </div>

      <a
        href={whatsappLink}
        className="book-btn"
        target="_blank"
        rel="noopener noreferrer"
        onClick={onNavigate}
      >
        BOOK NOW
      </a>
    </nav>
  );
}
