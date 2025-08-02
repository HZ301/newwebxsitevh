import React from 'react';
import { Globe, Smartphone, Target, Share2, Video, Bot, TrendingUp, PenTool, ArrowRight } from 'lucide-react';
import { mockServices } from '../mock';
import './ServicesSection.css';

const iconMap = {
  Globe,
  Smartphone,
  Target,
  Share2,
  Video,
  Bot,
  TrendingUp,
  PenTool
};

const ServicesSection = () => {
  const handleBookCall = () => {
    const message = encodeURIComponent("Hi QUENTRYA, I'm interested in your services");
    window.open(`https://wa.me/919432465369?text=${message}`, '_blank');
  };

  return (
    <section id="services" className="services-section">
      <div className="services-container">
        <div className="services-header">
          <h2 className="services-title">Our Expert Services</h2>
          <p className="services-subtitle">
            Comprehensive digital solutions designed to transform your business and accelerate growth
          </p>
        </div>

        <div className="services-grid">
          {mockServices.map((service) => {
            const IconComponent = iconMap[service.icon];
            return (
              <div key={service.id} className="service-card">
                <div className="service-icon">
                  <IconComponent size={32} />
                </div>
                
                <div className="service-content">
                  <h3 className="service-title">{service.title}</h3>
                  <p className="service-description">{service.description}</p>
                  
                  <ul className="service-features">
                    {service.features.map((feature, index) => (
                      <li key={index} className="service-feature">
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <button className="service-cta" onClick={handleBookCall}>
                  Get Started
                  <ArrowRight size={16} />
                </button>
              </div>
            );
          })}
        </div>

        <div className="services-bottom-cta">
          <h3 className="bottom-cta-title">Ready to Transform Your Business?</h3>
          <p className="bottom-cta-text">
            Let's discuss how our services can help you achieve your digital goals
          </p>
          <button className="btn-primary bottom-cta-btn" onClick={handleBookCall}>
            Book a Free Consultation
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;