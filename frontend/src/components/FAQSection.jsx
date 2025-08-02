import React, { useState } from 'react';
import { ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';
import { mockFAQs } from '../mock';
import './FAQSection.css';

const FAQSection = () => {
  const [openFAQ, setOpenFAQ] = useState(null);

  const toggleFAQ = (id) => {
    setOpenFAQ(openFAQ === id ? null : id);
  };

  const handleBookCall = () => {
    const message = encodeURIComponent("Hi QUENTRYA, I'm interested in your services");
    window.open(`https://wa.me/919432465369?text=${message}`, '_blank');
  };

  return (
    <section id="faq" className="faq-section">
      <div className="faq-container">
        <div className="faq-header">
          <h2 className="faq-title">Frequently Asked Questions</h2>
          <p className="faq-subtitle">
            Everything you need to know about working with QUENTRYA
          </p>
        </div>

        <div className="faq-content">
          <div className="faq-list">
            {mockFAQs.map((faq) => (
              <div key={faq.id} className={`faq-item ${openFAQ === faq.id ? 'open' : ''}`}>
                <button 
                  className="faq-question"
                  onClick={() => toggleFAQ(faq.id)}
                >
                  <span className="question-text">{faq.question}</span>
                  <span className="question-icon">
                    {openFAQ === faq.id ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </span>
                </button>
                
                <div className="faq-answer">
                  <div className="answer-content">
                    <p>{faq.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="faq-sidebar">
            <div className="faq-cta-card">
              <h3 className="cta-title">Still Have Questions?</h3>
              <p className="cta-text">
                Can't find the answer you're looking for? Our team is here to help you with any questions about our services.
              </p>
              <button className="btn-primary faq-cta-btn" onClick={handleBookCall}>
                Get in Touch
                <ArrowRight size={20} />
              </button>
            </div>

            <div className="contact-methods">
              <h4 className="methods-title">Contact Methods</h4>
              
              <div className="method-item">
                <div className="method-label">WhatsApp</div>
                <a href="https://wa.me/919432465369" className="method-link">
                  +91 94324 65369
                </a>
              </div>

              <div className="method-item">
                <div className="method-label">Email</div>
                <a href="mailto:info.quentrya@gmail.com" className="method-link">
                  info.quentrya@gmail.com
                </a>
              </div>

              <div className="method-item">
                <div className="method-label">Response Time</div>
                <div className="method-value">Within 2 hours</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;