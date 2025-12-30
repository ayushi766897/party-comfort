import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Party Comfort</h3>
            <p>Professional event planning equipment rental and labor services in New Delhi.</p>
            <p className="owner-name">👤 Owner: <strong>Bhagwan Das</strong></p>
          </div>

          <div className="footer-section">
            <h4>Contact Info</h4>
            <p>📍 Shop No 87, Near SBI ATM<br />
            Bhoop Singh Colony, Rajpur<br />
            Chhatarpur, New Delhi<br />
            Delhi 110068</p>
            <p className="footer-phone">📞 <a href="tel:+9199911755552">+91 99911 755552</a></p>
            <p className="footer-phone">📞 <a href="tel:+919211383946">+91 92113 83946</a></p>
            <p className="footer-whatsapp">💬 <a href="https://wa.me/9199911755552" target="_blank" rel="noopener noreferrer">WhatsApp Us</a></p>
            <p className="footer-map">🗺️ <a href="https://www.google.com/maps/search/?api=1&query=Chhatarpur+New+Delhi+110068" target="_blank" rel="noopener noreferrer">View on Map</a></p>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/products">Products</a></li>
              <li><a href="/workers">Labor Services</a></li>
              <li><a href="/about">About Us</a></li>
              <li><a href="/contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Our Services</h4>
            <ul>
              <li>Heater Rental</li>
              <li>Cooler Rental</li>
              <li>Event Equipment</li>
              <li>Labor Support</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2025 Party Comfort. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;