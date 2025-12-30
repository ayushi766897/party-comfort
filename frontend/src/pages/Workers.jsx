import { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import './Workers.css';

function Workers() {
  const [workers, setWorkers] = useState([]);
  const [selectedSpecialization, setSelectedSpecialization] = useState('all');
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name'); // name, experience, rate

  const specializations = [
    { value: 'all', label: 'All Workers' },
    { value: 'setup', label: 'Setup & Installation' },
    { value: 'delivery', label: 'Delivery' },
    { value: 'installation', label: 'Installation' },
    { value: 'maintenance', label: 'Maintenance' },
    { value: 'general', label: 'General Labor' }
  ];

  useEffect(() => {
    fetchWorkers();
  }, [selectedSpecialization, searchTerm]);

  const fetchWorkers = async () => {
    try {
      setLoading(true);
      let url = '/api/workers';
      
      // Build query parameters
      const params = [];
      if (selectedSpecialization !== 'all') {
        params.push(`specialization=${selectedSpecialization}`);
      }
      if (searchTerm) {
        params.push(`search=${searchTerm}`);
      }
      
      if (params.length > 0) {
        url += '?' + params.join('&');
      }
      
      const response = await axios.get(url);
      setWorkers(response.data);
    } catch (error) {
      console.error('Error fetching workers:', error);
    } finally {
      setLoading(false);
    }
  };

  // Filter and sort workers
  const filteredAndSortedWorkers = useMemo(() => {
    let result = [...workers];
    
    // Apply search filter
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(worker => 
        worker.name.toLowerCase().includes(term) ||
        worker.specialization.toLowerCase().includes(term) ||
        worker.phone.includes(term)
      );
    }
    
    // Apply specialization filter
    if (selectedSpecialization !== 'all') {
      result = result.filter(worker => worker.specialization === selectedSpecialization);
    }
    
    // Apply sorting
    switch (sortBy) {
      case 'experience-high':
        result.sort((a, b) => b.experience - a.experience);
        break;
      case 'experience-low':
        result.sort((a, b) => a.experience - b.experience);
        break;
      case 'rate-low':
        result.sort((a, b) => a.dailyRate - b.dailyRate);
        break;
      case 'rate-high':
        result.sort((a, b) => b.dailyRate - a.dailyRate);
        break;
      case 'name':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        break;
    }
    
    return result;
  }, [workers, searchTerm, selectedSpecialization, sortBy]);

  return (
    <div className="workers-page">
      <section className="page-header">
        <div className="container">
          <h1>Professional Labor Services</h1>
          <p>Experienced and professional workers for your event needs</p>
          <div className="worker-contact-info">
            <p><strong>Contact for Labor Services:</strong></p>
            <p>📞 <a href="tel:+9199911755552">+91 99911 755552</a></p>
            <p>📞 <a href="tel:+919211383946">+91 92113 83946</a></p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="workers-controls">
            <div className="search-box">
              <input
                type="text"
                placeholder="Search workers by name or specialization..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
              <span className="search-icon">🔍</span>
            </div>
            
            <div className="filters-row">
              <div className="category-filter">
                {specializations.map(spec => (
                  <button
                    key={spec.value}
                    className={`category-btn ${selectedSpecialization === spec.value ? 'active' : ''}`}
                    onClick={() => setSelectedSpecialization(spec.value)}
                  >
                    {spec.label}
                  </button>
                ))}
              </div>
              
              <div className="sort-filter">
                <select 
                  value={sortBy} 
                  onChange={(e) => setSortBy(e.target.value)}
                  className="sort-select"
                >
                  <option value="name">Sort by Name</option>
                  <option value="experience-high">Experience: High to Low</option>
                  <option value="experience-low">Experience: Low to High</option>
                  <option value="rate-low">Rate: Low to High</option>
                  <option value="rate-high">Rate: High to Low</option>
                </select>
              </div>
            </div>
          </div>

          {loading ? (
            <div className="loading">
              <div className="spinner"></div>
              <p>Loading expert workers...</p>
            </div>
          ) : filteredAndSortedWorkers.length === 0 ? (
            <div className="no-workers">
              <h3>No workers found</h3>
              <p>We couldn't find any workers matching your criteria. Please try different filters or search terms.</p>
              <div className="contact-prompt">
                <p>Need immediate assistance? Call us now:</p>
                <p><a href="tel:+9199911755552" className="btn btn-primary">📞 +91 99911 755552</a></p>
                <p><a href="tel:+919211383946" className="btn btn-secondary">📞 +91 92113 83946</a></p>
              </div>
            </div>
          ) : (
            <div className="grid grid-3">
              {filteredAndSortedWorkers.map(worker => (
                <div key={worker._id} className="worker-card card">
                  <div className="worker-info">
                    <h3>{worker.name}</h3>
                    <p className="worker-specialization">{worker.specialization}</p>
                    <div className="worker-details">
                      <p><strong>📞 Phone:</strong> {worker.phone}</p>
                      <p><strong>📅 Experience:</strong> {worker.experience} years</p>
                      <p className="worker-rate">₹{worker.dailyRate}/day</p>
                    </div>
                    {worker.available ? (
                      <div className="worker-actions">
                        <a href={`tel:${worker.phone.replace(/\s/g, '')}`} className="btn btn-primary btn-small">Call Worker</a>
                        <a href="/contact" className="btn btn-secondary btn-small">Book Service</a>
                      </div>
                    ) : (
                      <div className="unavailable-message">
                        <span className="unavailable-badge">Not Available</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section info-section">
        <div className="container">
          <div className="section-title">
            <h2>Why Hire Our Labor Team?</h2>
          </div>
          <div className="grid grid-2">
            <div className="info-card card">
              <h3>✓ Experienced Professionals</h3>
              <p>Our workers have years of experience in event setup and equipment handling.</p>
            </div>
            <div className="info-card card">
              <h3>✓ Reliable & Punctual</h3>
              <p>We ensure timely arrival and professional service for all events.</p>
            </div>
            <div className="info-card card">
              <h3>✓ Safety Trained</h3>
              <p>All our workers are trained in safety protocols and equipment handling.</p>
            </div>
            <div className="info-card card">
              <h3>✓ Competitive Rates</h3>
              <p>Fair pricing with no hidden costs for labor services.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Workers;