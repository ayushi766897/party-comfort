import './About.css';

function About() {
  return (
    <div className="about-page">
      <section className="page-header">
        <div className="container">
          <h1>About Party Comfort</h1>
          <p>Your trusted event planning partner since years</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="about-content grid grid-2">
            <div className="about-text">
              <h2>Who We Are</h2>
              <p className="owner-highlight">
                <strong>Party Comfort</strong> is proudly owned and managed by <strong className="owner-name-text">Mr. Bhagwan Das</strong>, 
                a dedicated entrepreneur committed to making every event special and memorable.
              </p>
              <p>
                Party Comfort is a premier event planning and equipment rental service located in the heart of New Delhi. 
                We specialize in providing high-quality event equipment including large heaters, industrial coolers, 
                tents, chairs, tables, and complete event setup solutions.
              </p>
              <p>
                With our extensive inventory and experienced labor team, we ensure that your event runs smoothly 
                from start to finish. Whether it's a wedding, corporate event, birthday celebration, or any special 
                occasion, we have everything you need.
              </p>
              <div className="call-to-action">
                <h3>📞 Ready to Plan Your Event?</h3>
                <p>Call us now for a free consultation:</p>
                <div className="contact-buttons">
                  <a href="tel:+9199911755552" className="btn btn-primary">📞 +91 99911 755552</a>
                  <a href="tel:+919211383946" className="btn btn-secondary">📞 +91 92113 83946</a>
                </div>
              </div>
            </div>
            <div className="about-image">
              <div className="owner-image-container">
                <img 
                  src="/images/owners/owner.jpeg" 
                  alt="Bhagwan Das - Owner of Party Comfort" 
                  className="owner-photo"
                  loading="lazy"
                />
                <div className="owner-info-card">
                  <h3>Bhagwan Das</h3>
                  <p>Founder & Owner</p>
                  <p className="owner-tagline">"Making Every Event Special"</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section location-section">
        <div className="container">
          <div className="section-title">
            <h2>Visit Our Store</h2>
            <p>We're located in Chhatarpur, New Delhi</p>
          </div>
          <div className="location-card card">
            <div className="location-info">
              <h3>📍 Our Address</h3>
              <p>
                <strong>Shop No 87</strong><br />
                Near SBI ATM<br />
                Bhoop Singh Colony, Rajpur<br />
                Chhatarpur, New Delhi<br />
                Delhi - 110068
              </p>
            </div>

            {/* Google Map */}
            <div className="map-container">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3506.5427896419517!2d77.17458931508073!3d28.50145498247067!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1f1f1f1f1f1f%3A0x1f1f1f1f1f1f1f1f!2sChhatarpur%2C%20New%20Delhi%2C%20Delhi%20110068!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
                width="100%"
                height="400"
                style={{ border: 0, borderRadius: '12px' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Party Comfort Location"
              ></iframe>
              <a 
                href="https://www.google.com/maps/search/?api=1&query=Chhatarpur+New+Delhi+110068" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn btn-primary map-direction-btn"
              >
                🗺️ Get Directions
              </a>
            </div>

            <div className="location-details">
              <div className="detail-item">
                <h4>📞 Contact</h4>
                <p>
                  <a href="tel:+9199911755552" className="about-phone-link">
                    +91 99911 755552
                  </a><br />
                  <a href="tel:+919211383946" className="about-phone-link">
                    +91 92113 83946
                  </a><br />
                  Call us for inquiries and bookings
                </p>
                <a href="https://wa.me/9199911755552" target="_blank" rel="noopener noreferrer" className="btn btn-secondary about-whatsapp-btn">
                  💬 WhatsApp
                </a>
              </div>
              <div className="detail-item">
                <h4>⏰ Working Hours</h4>
                <p>Open 7 days a week<br />
                9:00 AM - 8:00 PM</p>
              </div>
              <div className="detail-item">
                <h4>🚚 Delivery Available</h4>
                <p>We deliver across Delhi NCR</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section services-overview">
        <div className="container">
          <div className="section-title">
            <h2>What We Offer</h2>
          </div>
          <div className="grid grid-2">
            <div className="service-item card">
              <h3>🔥 Heating Solutions</h3>
              <p>Large capacity heaters perfect for winter events and outdoor gatherings. Keep your guests warm and comfortable.</p>
            </div>
            <div className="service-item card">
              <h3>❄️ Cooling Equipment</h3>
              <p>High-performance black coolers ideal for summer events, ensuring a pleasant atmosphere for your guests.</p>
            </div>
            <div className="service-item card">
              <h3>⛺ Complete Event Setup</h3>
              <p>Tents, chairs, tables, decorations, sound systems, and lighting - everything you need under one roof.</p>
            </div>
            <div className="service-item card">
              <h3>👷 Professional Labor</h3>
              <p>Skilled workers for equipment setup, installation, delivery, and event management support.</p>
            </div>
          </div>
          <div className="center-button">
            <a href="/contact" className="btn btn-primary">Get a Free Quote</a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;