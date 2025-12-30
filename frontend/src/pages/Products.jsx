import { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import './Products.css';

function Products() {
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name'); // name, price, popularity
  const [priceRange, setPriceRange] = useState([0, 10000]); // Min and max price

  const categories = [
    { value: 'all', label: 'All Products' },
    { value: 'heater', label: 'Heaters' },
    { value: 'ac', label: 'Air Conditioners' },
    { value: 'cooler', label: 'Fans & Cooling' }
  ];

  useEffect(() => {
    fetchProducts();
  }, [selectedCategory, searchTerm]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      let url = '/api/products';
      
      // Build query parameters
      const params = [];
      if (selectedCategory !== 'all') {
        params.push(`category=${selectedCategory}`);
      }
      if (searchTerm) {
        params.push(`search=${searchTerm}`);
      }
      
      if (params.length > 0) {
        url += '?' + params.join('&');
      }
      
      const response = await axios.get(url);
      setProducts(response.data);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  // Filter and sort products
  const filteredAndSortedProducts = useMemo(() => {
    let result = [...products];
    
    // Apply search filter
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(product => 
        product.name.toLowerCase().includes(term) ||
        product.description.toLowerCase().includes(term) ||
        (product.specifications && Object.values(product.specifications).some(val => 
          val && val.toString().toLowerCase().includes(term)
        ))
      );
    }
    
    // Apply category filter
    if (selectedCategory !== 'all') {
      result = result.filter(product => product.category === selectedCategory);
    }
    
    // Apply price range filter
    result = result.filter(product => 
      product.pricePerDay >= priceRange[0] && product.pricePerDay <= priceRange[1]
    );
    
    // Apply sorting
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.pricePerDay - b.pricePerDay);
        break;
      case 'price-high':
        result.sort((a, b) => b.pricePerDay - a.pricePerDay);
        break;
      case 'name':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        break;
    }
    
    return result;
  }, [products, searchTerm, selectedCategory, sortBy, priceRange]);

  // Get price range from products
  useEffect(() => {
    if (products.length > 0) {
      const prices = products.map(p => p.pricePerDay);
      const min = Math.min(...prices);
      const max = Math.max(...prices);
      setPriceRange([min, max]);
    }
  }, [products]);

  return (
    <div className="products-page">
      <section className="page-header">
        <div className="container">
          <h1>Premium Home Appliances</h1>
          <p>Professional quality equipment for all your event needs</p>
          <div className="header-note">
            <p>📞 Call us at <a href="tel:+9199911755552">+91 99911 755552</a> or <a href="tel:+919211383946">+91 92113 83946</a> for bulk orders and special pricing!</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="products-controls">
            <div className="search-box">
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
              <span className="search-icon">🔍</span>
            </div>
            
            <div className="filters-row">
              <div className="category-filter">
                {categories.map(cat => (
                  <button
                    key={cat.value}
                    className={`category-btn ${selectedCategory === cat.value ? 'active' : ''}`}
                    onClick={() => setSelectedCategory(cat.value)}
                  >
                    {cat.label}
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
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>
            </div>
            
            {products.length > 0 && (
              <div className="price-filter">
                <label>Price Range: ₹{priceRange[0]} - ₹{priceRange[1]}</label>
                <input 
                  type="range" 
                  min="0" 
                  max="10000" 
                  value={priceRange[1]} 
                  onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                  className="price-slider"
                />
              </div>
            )}
          </div>

          {loading ? (
            <div className="loading">
              <div className="spinner"></div>
              <p>Loading premium products...</p>
            </div>
          ) : filteredAndSortedProducts.length === 0 ? (
            <div className="no-products">
              <h3>No products found</h3>
              <p>We couldn't find any products matching your criteria. Please try different filters or search terms.</p>
              <div className="contact-prompt">
                <p>Need assistance? Call us now:</p>
                <p><a href="tel:+9199911755552" className="btn btn-primary">📞 +91 99911 755552</a></p>
                <p><a href="tel:+919211383946" className="btn btn-secondary">📞 +91 92113 83946</a></p>
              </div>
            </div>
          ) : (
            <div className="grid grid-3">
              {filteredAndSortedProducts.map(product => (
                <div key={product._id} className="product-card card">
                  <div className="product-image">
                    <img src={product.image || '/placeholder.jpg'} alt={product.name} loading="lazy" />
                    {!product.available && <span className="unavailable-badge">Not Available</span>}
                    {product.quantity < 5 && product.available && (
                      <span className="low-stock-badge">Low Stock: {product.quantity} left</span>
                    )}
                  </div>
                  <div className="product-info">
                    <h3>{product.name}</h3>
                    <p className="product-category">{product.category === 'heater' ? '🔥 Heater' : product.category === 'ac' ? '❄️ Air Conditioner' : '🌬️ Fan & Cooling'}</p>
                    <p className="product-description">{product.description}</p>
                    {product.specifications && (
                      <div className="product-specs">
                        {product.specifications.type && <span>Type: {product.specifications.type}</span>}
                        {product.specifications.capacity && <span>Capacity: {product.specifications.capacity}</span>}
                        {product.specifications.cooling && <span>Cooling: {product.specifications.cooling}</span>}
                        {product.specifications.power && <span>Power: {product.specifications.power}</span>}
                      </div>
                    )}
                    <div className="product-footer">
                      <span className="product-price">₹{product.pricePerDay}/day</span>
                      <span className="product-quantity">Qty: {product.quantity}</span>
                    </div>
                    <div className="product-actions">
                      <a href="tel:+9199911755552" className="btn btn-primary btn-small">Call to Order</a>
                      <a href="/contact" className="btn btn-secondary btn-small">Request Quote</a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default Products;