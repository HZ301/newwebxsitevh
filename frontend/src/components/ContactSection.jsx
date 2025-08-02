import React, { useState } from 'react';
import { ArrowRight, Mail, Phone, MessageCircle, MapPin } from 'lucide-react';
import { mockContactInfo } from '../mock';
import './ContactSection.css';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission (will be replaced with actual API call)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        company: '',
        service: '',
        message: ''
      });
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus(null), 5000);
    }
  };

  const handleBookCall = () => {
    const message = encodeURIComponent("Hi QUENTRYA, I'm interested in your services");
    window.open(`https://wa.me/919432465369?text=${message}`, '_blank');
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <div className="contact-header">
          <h2 className="contact-title">Get in Touch</h2>
          <p className="contact-subtitle">
            Ready to transform your digital presence? Let's discuss your project and bring your vision to life.
          </p>
        </div>

        <div className="contact-content">
          <div className="contact-info">
            <div className="contact-methods">
              <div className="method-card">
                <div className="method-icon">
                  <MessageCircle size={24} />
                </div>
                <div className="method-content">
                  <h4 className="method-title">WhatsApp</h4>
                  <p className="method-description">Quick response for urgent inquiries</p>
                  <button className="method-link" onClick={handleBookCall}>
                    Chat Now
                  </button>
                </div>
              </div>

              <div className="method-card">
                <div className="method-icon">
                  <Mail size={24} />
                </div>
                <div className="method-content">
                  <h4 className="method-title">Email</h4>
                  <p className="method-description">Detailed project discussions</p>
                  <a href={`mailto:${mockContactInfo.email}`} className="method-link">
                    {mockContactInfo.email}
                  </a>
                </div>
              </div>

              <div className="method-card">
                <div className="method-icon">
                  <Phone size={24} />
                </div>
                <div className="method-content">
                  <h4 className="method-title">Phone</h4>
                  <p className="method-description">Direct consultation calls</p>
                  <a href={`tel:${mockContactInfo.phone}`} className="method-link">
                    {mockContactInfo.phone}
                  </a>
                </div>
              </div>

              <div className="method-card">
                <div className="method-icon">
                  <MapPin size={24} />
                </div>
                <div className="method-content">
                  <h4 className="method-title">Location</h4>
                  <p className="method-description">Serving clients globally</p>
                  <span className="method-link">
                    {mockContactInfo.address}
                  </span>
                </div>
              </div>
            </div>

            <div className="response-time">
              <h4 className="response-title">Response Time</h4>
              <p className="response-text">
                We typically respond to all inquiries within 2 hours during business hours.
                For urgent matters, WhatsApp is the fastest way to reach us.
              </p>
            </div>
          </div>

          <div className="contact-form-container">
            <h3 className="form-title">Send us a Message</h3>
            
            {submitStatus === 'success' && (
              <div className="form-message success">
                Thank you! Your message has been sent successfully. We'll get back to you soon.
              </div>
            )}
            
            {submitStatus === 'error' && (
              <div className="form-message error">
                Sorry, there was an error sending your message. Please try again or contact us directly.
              </div>
            )}

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name" className="form-label">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email" className="form-label">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="company" className="form-label">Company Name</label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleInputChange}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="service" className="form-label">Service Interest</label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleInputChange}
                  className="form-select"
                >
                  <option value="">Select a service...</option>
                  <option value="website">Website Creation</option>
                  <option value="app">App Creation</option>
                  <option value="advertising">Paid Advertising</option>
                  <option value="social-media">Social Media Marketing</option>
                  <option value="video">Video Creation</option>
                  <option value="ai-automation">AI Automation Bots</option>
                  <option value="social-growth">Social Media Handling & Growth</option>
                  <option value="copywriting">Copywriting & Content Writing</option>
                  <option value="multiple">Multiple Services</option>
                  <option value="consultation">Consultation</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="message" className="form-label">Project Details *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  className="form-textarea"
                  rows="5"
                  placeholder="Tell us about your project, goals, timeline, and any specific requirements..."
                  required
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="btn-primary form-submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
                <ArrowRight size={20} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;