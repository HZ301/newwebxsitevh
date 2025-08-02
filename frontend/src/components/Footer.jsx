import React from 'react';
import { ArrowRight, Mail, Phone, MessageCircle } from 'lucide-react';
import { mockContactInfo } from '../mock';
import './Footer.css';

const Footer = () => {
  const handleBookCall = () => {
    const message = encodeURIComponent("Hi QUENTRYA, I'm interested in your services");
    window.open(`https://wa.me/919432465369?text=${message}`, '_blank');
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="brand-name">QUENTRYA</span>
              <span className="brand-tagline">imagine . innovate . inspire</span>
            </div>
            <p className="footer-description">
              Transform your digital vision into reality with cutting-edge solutions that drive growth, 
              engagement, and success. Your partner in digital innovation.
            </p>
            <button className="btn-primary footer-cta" onClick={handleBookCall}>
              Start Your Project
              <ArrowRight size={20} />
            </button>
          </div>

          <div className="footer-links">
            <div className="link-group">
              <h4 className="link-title">Services</h4>
              <ul className="link-list">
                <li><a href="#services" onClick={(e) => { e.preventDefault(); scrollToSection('services'); }}>Website Creation</a></li>
                <li><a href="#services" onClick={(e) => { e.preventDefault(); scrollToSection('services'); }}>App Creation</a></li>
                <li><a href="#services" onClick={(e) => { e.preventDefault(); scrollToSection('services'); }}>Paid Advertising</a></li>
                <li><a href="#services" onClick={(e) => { e.preventDefault(); scrollToSection('services'); }}>Social Media Marketing</a></li>
                <li><a href="#services" onClick={(e) => { e.preventDefault(); scrollToSection('services'); }}>Video Creation</a></li>
                <li><a href="#services" onClick={(e) => { e.preventDefault(); scrollToSection('services'); }}>AI Automation</a></li>
              </ul>
            </div>

            <div className="link-group">
              <h4 className="link-title">Company</h4>
              <ul className="link-list">
                <li><a href="#about" onClick={(e) => { e.preventDefault(); scrollToSection('about'); }}>About Us</a></li>
                <li><a href="#faq" onClick={(e) => { e.preventDefault(); scrollToSection('faq'); }}>FAQ</a></li>
                <li><a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}>Contact</a></li>
                <li><a href="#" onClick={(e) => e.preventDefault()}>Privacy Policy</a></li>
                <li><a href="#" onClick={(e) => e.preventDefault()}>Terms of Service</a></li>
              </ul>
            </div>

            <div className="link-group">
              <h4 className="link-title">Connect</h4>
              <div className="contact-info">
                <div className="contact-item">
                  <MessageCircle size={16} />
                  <a href="https://wa.me/919432465369" target="_blank" rel="noopener noreferrer">
                    WhatsApp
                  </a>
                </div>
                <div className="contact-item">
                  <Mail size={16} />
                  <a href={`mailto:${mockContactInfo.email}`}>
                    {mockContactInfo.email}
                  </a>
                </div>
                <div className="contact-item">
                  <Phone size={16} />
                  <a href={`tel:${mockContactInfo.phone}`}>
                    {mockContactInfo.phone}
                  </a>
                </div>
              </div>

              <div className="social-links">
                <a href="#" className="social-link">LinkedIn</a>
                <a href="#" className="social-link">Twitter</a>
                <a href="#" className="social-link">Instagram</a>
                <a href="#" className="social-link">Facebook</a>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p className="copyright">
              © {currentYear} QUENTRYA. All rights reserved.
            </p>
            <div className="footer-bottom-links">
              <a href="#" onClick={(e) => e.preventDefault()}>Privacy</a>
              <a href="#" onClick={(e) => e.preventDefault()}>Terms</a>
              <a href="#" onClick={(e) => e.preventDefault()}>Cookies</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;