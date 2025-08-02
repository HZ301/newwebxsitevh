import React, { useState, useEffect } from 'react';
import Spline from '@splinetool/react-spline';
import { ArrowRight, Sparkles } from 'lucide-react';
import './HeroSection.css';

const HeroSection = () => {
  const [splineLoaded, setSplineLoaded] = useState(false);

  const handleBookCall = () => {
    const message = encodeURIComponent("Hi QUENTRYA, I'm interested in your services");
    window.open(`https://wa.me/919432465369?text=${message}`, '_blank');
  };

  const scrollToServices = () => {
    const element = document.getElementById('services');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const onSplineLoad = () => {
    setSplineLoaded(true);
  };

  return (
    <section id="hero" className="hero-section">
      {/* Animated background particles */}
      <div className="hero-particles">
        {[...Array(30)].map((_, i) => (
          <div key={i} className={`particle particle-${i % 5}`} />
        ))}
      </div>

      {/* Gradient overlays */}
      <div className="hero-gradient-1"></div>
      <div className="hero-gradient-2"></div>
      <div className="hero-gradient-3"></div>

      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-text">
            <div className="hero-badge">
              <Sparkles size={16} />
              <span>Premium Digital Solutions</span>
            </div>

            <h1 className="hero-title">
              Transform Your 
              <span className="title-break">Digital</span>
              <span className="highlight-text"> Vision </span>
              <span className="title-break">Into Reality</span>
            </h1>
            
            <p className="hero-description">
              From stunning websites to powerful apps, cutting-edge AI automation to viral video content – 
              <strong> QUENTRYA</strong> brings your boldest digital dreams to life with precision, creativity, and innovation.
            </p>

            <div className="hero-stats">
              <div className="stat-item">
                <span className="stat-number">500+</span>
                <span className="stat-label">Projects Delivered</span>
                <div className="stat-glow"></div>
              </div>
              <div className="stat-item">
                <span className="stat-number">200+</span>
                <span className="stat-label">Happy Clients</span>
                <div className="stat-glow"></div>
              </div>
              <div className="stat-item">
                <span className="stat-number">50+</span>
                <span className="stat-label">Expert Team</span>
                <div className="stat-glow"></div>
              </div>
            </div>

            <div className="hero-cta">
              <button className="btn-primary hero-primary-btn" onClick={handleBookCall}>
                <span>Book a Call</span>
                <ArrowRight size={20} />
                <div className="btn-glow"></div>
              </button>
              <button className="btn-secondary hero-secondary-btn" onClick={scrollToServices}>
                <span>Explore Services</span>
                <ArrowRight size={20} />
              </button>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-container">
              {/* Fallback animated elements while Spline loads */}
              {!splineLoaded && (
                <div className="fallback-animation">
                  <div className="orbit-container">
                    <div className="orbit orbit-1">
                      <div className="orbit-ball"></div>
                    </div>
                    <div className="orbit orbit-2">
                      <div className="orbit-ball"></div>
                    </div>
                    <div className="orbit orbit-3">
                      <div className="orbit-ball"></div>
                    </div>
                  </div>
                  <div className="center-glow"></div>
                </div>
              )}

              {/* Spline 3D Scene */}
              <div className={`spline-container ${splineLoaded ? 'loaded' : ''}`}>
                <Spline
                  scene="https://prod.spline.design/NbVmy6DPLhY-5Lvg/scene.splinecode"
                  onLoad={onSplineLoad}
                  style={{ width: '100%', height: '100%' }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;