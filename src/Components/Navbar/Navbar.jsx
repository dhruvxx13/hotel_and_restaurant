
import React from 'react';
import { Link, NavLink } from 'react-router-dom';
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

      <Link
        to="/booking"
        className="book-btn"
        onClick={onNavigate}
      >
        BOOK NOW
      </Link>
    </nav>
  );
}
