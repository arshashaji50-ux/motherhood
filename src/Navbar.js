import React, { useState, useEffect } from 'react';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={scrolled ? 'navbar navbar--scrolled' : 'navbar'}>
      <div className="navbar__inner container">

        <a href="/" className="navbar__logo">
          <span className="navbar__logo-mark"></span>
          <span className="navbar__logo-text">TK</span>
        </a>

        <ul className={menuOpen ? 'navbar__links navbar__links--open' : 'navbar__links'}>
          <li><a href="#services" className="navbar__link">Services</a></li>
          <li><a href="#works" className="navbar__link">Works</a></li>
          <li><a href="#case-study" className="navbar__link navbar__link--active">Case Study</a></li>
          <li><a href="#careers" className="navbar__link">Careers</a></li>
          <li><a href="#blog" className="navbar__link">Blog</a></li>
        </ul>

        <a href="#contact" className="navbar__cta">
          Contact Us <span className="navbar__cta-arrow">↗</span>
        </a>

        <button
          className={menuOpen ? 'navbar__hamburger is-open' : 'navbar__hamburger'}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

      </div>
    </nav>
  );
}