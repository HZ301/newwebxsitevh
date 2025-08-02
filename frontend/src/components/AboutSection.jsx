import React from 'react';
import { ArrowRight, Users, Award, Zap, Globe } from 'lucide-react';
import { mockStats } from '../mock';
import './AboutSection.css';

const AboutSection = () => {
  const handleBookCall = () => {
    const message = encodeURIComponent("Hi QUENTRYA, I'm interested in your services");
    window.open(`https://wa.me/919432465369?text=${message}`, '_blank');
  };

  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <div className="about-content">
          <div className="about-text">
            <h2 className="about-title">About QUENTRYA</h2>
            <p className="about-description">
              We are digital innovators, creative storytellers, and technology pioneers dedicated to transforming 
              businesses through cutting-edge digital solutions. At QUENTRYA, we don't just build websites and apps – 
              we craft digital experiences that captivate, engage, and convert.
            </p>
            
            <div className="about-highlights">
              <div className="highlight-item">
                <div className="highlight-icon">
                  <Zap size={24} />
                </div>
                <div className="highlight-content">
                  <h4 className="highlight-title">Innovation-First Approach</h4>
                  <p className="highlight-text">
                    We leverage the latest technologies and creative strategies to deliver solutions that set you apart from the competition.
                  </p>
                </div>
              </div>

              <div className="highlight-item">
                <div className="highlight-icon">
                  <Users size={24} />
                </div>
                <div className="highlight-content">
                  <h4 className="highlight-title">Client-Centric Focus</h4>
                  <p className="highlight-text">
                    Your success is our mission. We work closely with you to understand your vision and bring it to life with precision.
                  </p>
                </div>
              </div>

              <div className="highlight-item">
                <div className="highlight-icon">
                  <Award size={24} />
                </div>
                <div className="highlight-content">
                  <h4 className="highlight-title">Proven Excellence</h4>
                  <p className="highlight-text">
                    With hundreds of successful projects and satisfied clients, we've established ourselves as industry leaders.
                  </p>
                </div>
              </div>

              <div className="highlight-item">
                <div className="highlight-icon">
                  <Globe size={24} />
                </div>
                <div className="highlight-content">
                  <h4 className="highlight-title">Global Reach</h4>
                  <p className="highlight-text">
                    We serve clients worldwide, bringing local expertise with global perspective to every project.
                  </p>
                </div>
              </div>
            </div>

            <button className="btn-primary about-cta" onClick={handleBookCall}>
              Let's Work Together
              <ArrowRight size={20} />
            </button>
          </div>

          <div className="about-stats">
            <h3 className="stats-title">Our Impact in Numbers</h3>
            <div className="stats-grid">
              {mockStats.map((stat, index) => (
                <div key={index} className="stat-card">
                  <div className="stat-number">{stat.number}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="company-info">
              <h4 className="info-title">Get in Touch</h4>
              <div className="contact-links">
                <a href="mailto:info.quentrya@gmail.com" className="contact-link">
                  info.quentrya@gmail.com
                </a>
                <a href="tel:+919432465369" className="contact-link">
                  +91 94324 65369
                </a>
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
      </div>
    </section>
  );
};

export default AboutSection;