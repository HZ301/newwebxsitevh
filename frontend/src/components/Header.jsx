import React, { useState, useEffect } from 'react';
import './Header.css';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const handleBookCall = () => {
    const message = encodeURIComponent("Hi QUENTRYA, I'm interested in your services");
    window.open(`https://wa.me/919432465369?text=${message}`, '_blank');
  };

  return (
    <header className={`dark-header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="header-content">
        <div className="logo-container" onClick={() => scrollToSection('hero')}>
          <span className="company-name">QUENTRYA</span>
          <span className="company-tagline">imagine . innovate . inspire</span>
        </div>

        <nav className="dark-nav desktop-nav">
          <button className="dark-nav-link" onClick={() => scrollToSection('hero')}>
            Home
          </button>
          <button className="dark-nav-link" onClick={() => scrollToSection('services')}>
            Services
          </button>
          <button className="dark-nav-link" onClick={() => scrollToSection('about')}>
            About
          </button>
          <button className="dark-nav-link" onClick={() => scrollToSection('faq')}>
            FAQ
          </button>
          <button className="dark-nav-link" onClick={() => scrollToSection('contact')}>
            Contact
          </button>
        </nav>

        <button className="btn-primary header-cta" onClick={handleBookCall}>
          Book a Call
        </button>

        <button 
          className="mobile-menu-toggle"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="mobile-menu">
          <nav className="mobile-nav">
            <button className="mobile-nav-link" onClick={() => scrollToSection('hero')}>
              Home
            </button>
            <button className="mobile-nav-link" onClick={() => scrollToSection('services')}>
              Services
            </button>
            <button className="mobile-nav-link" onClick={() => scrollToSection('about')}>
              About
            </button>
            <button className="mobile-nav-link" onClick={() => scrollToSection('faq')}>
              FAQ
            </button>
            <button className="mobile-nav-link" onClick={() => scrollToSection('contact')}>
              Contact
            </button>
            <button className="btn-primary mobile-cta" onClick={handleBookCall}>
              Book a Call
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;