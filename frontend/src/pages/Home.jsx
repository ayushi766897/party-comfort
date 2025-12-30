import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  useEffect(() => {
    // Counter animation
    const counters = document.querySelectorAll('.stat-number');
    const speed = 200; // The lower the slower

    counters.forEach(counter => {
      const updateCount = () => {
        const target = +counter.getAttribute('data-target');
        const count = +counter.innerText;

        // Lower inc to slow and higher to slow
        const inc = target / speed;

        // Check if target is reached
        if (count < target) {
          // Add inc to count and output in counter
          counter.innerText = Math.ceil(count + inc);
          // Call function every ms
          setTimeout(updateCount, 1);
        } else {
          counter.innerText = target;
        }
      };

      updateCount();
    });
    
    // Add scroll animation effects
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animated');
        }
      });
    }, observerOptions);
    
    document.querySelectorAll('.card, .section-title').forEach(el => {
      observer.observe(el);
    });
    
    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div className="home">
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">Welcome to Party Comfort</h1>
            <p className="hero-subtitle">Your Trusted Event Planning Partner in New Delhi</p>
            <p className="hero-description">
              We provide premium quality heaters, coolers, and event equipment rental services 
              along with professional labor support for all your event needs.
            </p>
            <div className="hero-buttons">
              <Link to="/products" className="btn btn-primary hero-btn">View Products</Link>
              <Link to="/contact" className="btn btn-secondary hero-btn">Contact Us</Link>
            </div>
          </div>
        </div>
        <div className="hero-animation">
          <div className="floating-element element-1">🔥</div>
          <div className="floating-element element-2">❄️</div>
          <div className="floating-element element-3">👷</div>
        </div>
      </section>

      <section className="section services-section">
        <div className="container">
          <div className="section-title">
            <h2>Our Premium Services</h2>
            <p>Complete event equipment and labor solutions</p>
          </div>
          <div className="grid grid-3">
            <div className="service-card card">
              <div className="service-icon">🔥</div>
              <h3>Industrial Heaters</h3>
              <p>Large industrial heaters perfect for winter events, outdoor gatherings, and ceremonies.</p>
              <Link to="/products" className="btn btn-small">View Heaters</Link>
            </div>
            <div className="service-card card">
              <div className="service-icon">❄️</div>
              <h3>Desert Coolers</h3>
              <p>High-capacity black desert coolers ideal for summer events, keeping your guests comfortable.</p>
              <Link to="/products" className="btn btn-small">View Coolers</Link>
            </div>
            <div className="service-card card">
              <div className="service-icon">🌡️</div>
              <h3>Air Conditioners</h3>
              <p>Split and window AC units for indoor events with efficient cooling solutions.</p>
              <Link to="/products" className="btn btn-small">View ACs</Link>
            </div>
            <div className="service-card card">
              <div className="service-icon">👷</div>
              <h3>Labor Services</h3>
              <p>Experienced workers for setup, installation, delivery, and event management.</p>
              <Link to="/workers" className="btn btn-small">View Workers</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section why-choose">
        <div className="container">
          <div className="section-title">
            <h2>Why Choose Party Comfort?</h2>
            <p>Your satisfaction is our priority</p>
          </div>
          <div className="grid grid-2">
            <div className="feature-item card">
              <h3>✓ Quality Equipment</h3>
              <p>Well-maintained, high-quality equipment ensuring reliable performance.</p>
            </div>
            <div className="feature-item card">
              <h3>✓ Experienced Team</h3>
              <p>Professional labor force with years of event management experience.</p>
            </div>
            <div className="feature-item card">
              <h3>✓ Competitive Pricing</h3>
              <p>Best rates in New Delhi with transparent pricing and no hidden charges.</p>
            </div>
            <div className="feature-item card">
              <h3>✓ 24/7 Support</h3>
              <p>Round-the-clock customer support for all your event needs.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section testimonials-section">
        <div className="container">
          <div className="section-title">
            <h2>What Our Clients Say</h2>
            <p>Trusted by hundreds of satisfied customers</p>
          </div>
          <div className="testimonials-grid">
            <div className="testimonial-card card">
              <div className="testimonial-content">
                <p>"Part Comfort made our wedding reception perfect with their excellent heaters and professional setup team. Highly recommended!"</p>
                <div className="testimonial-author">
                  <div className="author-info">
                    <h4>Rajesh Kumar</h4>
                    <p>Wedding Event</p>
                  </div>
                  <div className="rating">★★★★★</div>
                </div>
              </div>
            </div>
            <div className="testimonial-card card">
              <div className="testimonial-content">
                <p>"The coolers provided for our corporate event were top-notch. Great service and reasonable pricing. Will definitely hire again!"</p>
                <div className="testimonial-author">
                  <div className="author-info">
                    <h4>Priya Sharma</h4>
                    <p>Corporate Event</p>
                  </div>
                  <div className="rating">★★★★★</div>
                </div>
              </div>
            </div>
            <div className="testimonial-card card">
              <div className="testimonial-content">
                <p>"Their labor team is exceptional. Prompt, professional, and handled everything perfectly for our birthday party."</p>
                <div className="testimonial-author">
                  <div className="author-info">
                    <h4>Vikram Singh</h4>
                    <p>Birthday Celebration</p>
                  </div>
                  <div className="rating">★★★★★</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number" data-target="500">0</div>
              <div className="stat-label">Events Completed</div>
            </div>
            <div className="stat-item">
              <div className="stat-number" data-target="200">0</div>
              <div className="stat-label">Happy Clients</div>
            </div>
            <div className="stat-item">
              <div className="stat-number" data-target="50">0</div>
              <div className="stat-label">Equipment Types</div>
            </div>
            <div className="stat-item">
              <div className="stat-number" data-target="25">0</div>
              <div className="stat-label">Expert Workers</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Plan Your Event?</h2>
            <p>Contact us today for a free consultation and quote</p>
            <div className="cta-buttons">
              <Link to="/contact" className="btn btn-primary cta-btn">Get Started</Link>
              <a 
                href="https://www.google.com/maps/search/?api=1&query=Chhatarpur+New+Delhi+110068" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn btn-secondary cta-btn"
              >
                🗺️ Visit Our Shop
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;