import { useState, useEffect } from 'react';
import axios from 'axios';
import useAnalytics from '../hooks/useAnalytics';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: '',
    eventDate: '',
    message: ''
  });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { trackEvent } = useAnalytics();

  useEffect(() => {
    // Prefill form with URL parameters if available
    const urlParams = new URLSearchParams(window.location.search);
    const prefillData = {};
    for (let [key, value] of urlParams) {
      if (formData.hasOwnProperty(key)) {
        prefillData[key] = value;
      }
    }
    if (Object.keys(prefillData).length > 0) {
      setFormData(prev => ({ ...prev, ...prefillData }));
    }
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', message: '' });

    try {
      const response = await axios.post('/api/contact', formData);
      
      // Track contact submission (fail gracefully if analytics fails)
      try {
        await trackEvent('contact_submit', {
          metadata: {
            name: formData.name,
            eventType: formData.eventType,
            eventDate: formData.eventDate
          }
        });
      } catch (analyticsError) {
        console.warn('Analytics tracking failed:', analyticsError);
      }

      setStatus({
        type: 'success',
        message: 'Thank you! Your message has been sent successfully. We will contact you soon.'
      });
      setIsSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        eventType: '',
        eventDate: '',
        message: ''
      });
    } catch (error) {
      setStatus({
        type: 'error',
        message: 'Sorry, there was an error sending your message. Please try again or contact us directly.'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-page">
      <section className="page-header">
        <div className="container">
          <h1>Contact Us Today</h1>
          <p>Get in touch for your event planning needs</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-info">
              <h2>Get In Touch</h2>
              <p>Have questions or ready to book? We're here to help!</p>

              <div className="info-blocks">
                <div className="info-block card">
                  <div className="info-icon">📍</div>
                  <h3>Visit Us</h3>
                  <p>
                    Shop No 87, Near SBI ATM<br />
                    Bhoop Singh Colony, Rajpur<br />
                    Chhatarpur, New Delhi<br />
                    Delhi - 110068
                  </p>
                  <a 
                    href="https://www.google.com/maps/search/?api=1&query=Chhatarpur+New+Delhi+110068" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="btn btn-primary view-map-btn"
                  >
                    🗺️ View on Map
                  </a>
                </div>

                <div className="info-block card">
                  <div className="info-icon">📞</div>
                  <h3>Call Us</h3>
                  <p>
                    <a href="tel:+9199911755552" className="contact-link phone-link">
                      +91 99911 755552
                    </a><br />
                    <a href="tel:+919211383946" className="contact-link phone-link">
                      +91 92113 83946
                    </a><br />
                    Available 7 days a week<br />
                    9:00 AM - 8:00 PM
                  </p>
                  <div className="quick-call-buttons">
                    <a href="tel:+9199911755552" className="btn btn-primary btn-small">📞 Quick Call</a>
                    <a href="https://wa.me/9199911755552" target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-small">💬 WhatsApp</a>
                  </div>
                </div>

                <div className="info-block card">
                  <div className="info-icon">⏰</div>
                  <h3>Working Hours</h3>
                  <p>
                    Monday - Sunday: 9:00 AM - 8:00 PM<br />
                    We're open all days for your convenience
                  </p>
                  <div className="working-hours-highlight">
                    <span className="open-status">🟢 Open Now</span>
                  </div>
                </div>
              </div>

              <div className="emergency-contact">
                <h3>Emergency Contact</h3>
                <p>For urgent matters outside business hours:</p>
                <p className="emergency-number">📞 <a href="tel:+9199911755552">+91 99911 755552</a></p>
              </div>
              
              <div className="social-links">
                <h3>Connect With Us</h3>
                <div className="social-icons">
                  <a href="https://wa.me/9199911755552" target="_blank" rel="noopener noreferrer" className="social-icon">
                    <span className="icon">💬</span>
                    <span className="label">WhatsApp</span>
                  </a>
                  <a href="tel:+9199911755552" className="social-icon">
                    <span className="icon">📞</span>
                    <span className="label">Call</span>
                  </a>
                  <a href="https://www.google.com/maps/search/?api=1&query=Chhatarpur+New+Delhi+110068" target="_blank" rel="noopener noreferrer" className="social-icon">
                    <span className="icon">🗺️</span>
                    <span className="label">Map</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="contact-form-container">
              <h2>{isSubmitted ? 'Thank You!' : 'Send Us a Message'}</h2>
              {isSubmitted ? (
                <div className="thank-you-message">
                  <div className="success-icon">✅</div>
                  <p>We've received your inquiry and will contact you shortly.</p>
                  <p>In the meantime, feel free to call us directly for immediate assistance.</p>
                  <div className="direct-contact">
                    <a href="tel:+9199911755552" className="btn btn-primary">📞 Call Now</a>
                  </div>
                  
                  <div className="follow-up-options">
                    <h3>Stay Connected</h3>
                    <p>You can also reach us through these channels:</p>
                    <div className="quick-links">
                      <a href="https://wa.me/9199911755552" target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-small">💬 WhatsApp</a>
                      <a href="tel:+919211383946" className="btn btn-secondary btn-small">📞 Alternative Number</a>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="form-grid">
                    <div className="form-group">
                      <label htmlFor="name">Full Name *</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Enter your name"
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="email">Email *</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="your@email.com"
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="phone">Phone Number *</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        placeholder="+91 XXXXX XXXXX"
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="eventType">Event Type</label>
                      <select
                        id="eventType"
                        name="eventType"
                        value={formData.eventType}
                        onChange={handleChange}
                      >
                        <option value="">Select event type</option>
                        <option value="wedding">Wedding</option>
                        <option value="birthday">Birthday Party</option>
                        <option value="corporate">Corporate Event</option>
                        <option value="religious">Religious Ceremony</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label htmlFor="eventDate">Event Date</label>
                      <input
                        type="date"
                        id="eventDate"
                        name="eventDate"
                        value={formData.eventDate}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="form-group full-width">
                    <label htmlFor="message">Message *</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows="5"
                      placeholder="Tell us about your event requirements..."
                    ></textarea>
                  </div>

                  {status.message && (
                    <div className={`status-message ${status.type}`}>
                      {status.message}
                    </div>
                  )}

                  <button type="submit" className="btn btn-primary submit-btn" disabled={loading}>
                    {loading ? (
                      <>
                        <span className="spinner"></span>
                        Sending...
                      </>
                    ) : (
                      'Send Message'
                    )}
                  </button>
                  
                  <div className="form-note">
                    <p>🔒 Your information is secure. We respect your privacy and will never share your details.</p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Google Map Section */}
        <div className="map-section">
          <h2 className="map-title">🗺️ Find Us on Map</h2>
          <div className="map-wrapper">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3506.5427896419517!2d77.17458931508073!3d28.50145498247067!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1f1f1f1f1f1f%3A0x1f1f1f1f1f1f1f1f!2sChhatarpur%2C%20New%20Delhi%2C%20Delhi%20110068!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
              width="100%"
              height="450"
              style={{ border: 0, borderRadius: '16px' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Party Comfort Location Map"
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;