import React from 'react';
import './Pricing.css';

const Pricing = () => {
  const products = [
    {
      id: 1,
      name: "Permanent Heater",
      category: "heater",
      price: "₹1,600",
      image: "/images/heaters/permanent-heater.jpeg",
      description: "High-quality permanent heater for reliable heating"
    },
    {
      id: 2,
      name: "Blower Heater",
      category: "heater",
      price: "₹1,500",
      image: "/images/heaters/bulb-heater.jpeg",
      description: "Efficient blower heater for quick warming"
    },
    {
      id: 3,
      name: "Mushroom Heater",
      category: "heater",
      price: "₹1,200",
      image: "/images/heaters/mushroom-heater.jpeg",
      description: "Compact mushroom heater for small spaces"
    },
    {
      id: 4,
      name: "Electric Heater",
      category: "heater",
      price: "₹2,000",
      image: "/images/heaters/electrical-heater.jpeg",
      description: "Modern electric heater with safety features"
    },
    {
      id: 5,
      name: "Tower AC (4 Ton)",
      category: "ac",
      price: "₹5,000",
      image: "/images/acs/table-ac-4ton.jpeg",
      description: "Powerful 4-ton tower air conditioner"
    },
    {
      id: 6,
      name: "Tower AC (3 Ton)",
      category: "ac",
      price: "₹4,000",
      image: "/images/acs/durable-ac-8to30ton.jpeg",
      description: "Efficient 3-ton tower air conditioner"
    },
    {
      id: 7,
      name: "Double Heater (8.5 Ton)",
      category: "heater",
      price: "₹8,500",
      image: "/images/acs/durable-ac-8to30ton.jpeg",
      description: "Heavy-duty double heater for large spaces"
    },
    {
      id: 8,
      name: "Ceiling Fan",
      category: "fan",
      price: "₹600 per piece",
      image: "/images/coolers/evaporative-cooler.jpeg",
      description: "Premium ceiling fan for continuous operation"
    },
    {
      id: 9,
      name: "Air Cooler",
      category: "cooler",
      price: "₹1,000 per piece",
      image: "/images/coolers/mist-fan.jpeg",
      description: "Energy-efficient air cooler for summer"
    }
  ];

  return (
    <div className="pricing-page">
      <section className="page-header">
        <div className="container">
          <h1>Equipment Rental Pricing</h1>
          <p>Premium quality equipment at competitive rates</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-title">
            <h2>Our Equipment Rates</h2>
            <p>Transparent pricing with no hidden charges</p>
          </div>

          <div className="pricing-grid">
            {products.map((product) => (
              <div key={product.id} className="pricing-card card">
                <div className="product-image">
                  <img src={product.image} alt={product.name} />
                </div>
                <div className="product-info">
                  <h3>{product.name}</h3>
                  <p className="product-description">{product.description}</p>
                  <div className="product-price">{product.price}</div>
                  <button className="btn btn-primary">Book Now</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Pricing;