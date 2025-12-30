import React, { useEffect } from 'react';
import './EquipmentPricing.css';

const EquipmentPricing = () => {
  const products = [
    {
      id: 1,
      name: "Permanent heater",
      category: "Heating",
      price: "₹1600",
      image: "/images/heaters/permanent-heater.jpeg",
      features: ["High Efficiency", "Energy Saving", "Safety Lock"]
    },
    {
      id: 2,
      name: "Bulb heater",
      category: "Heating",
      price: "₹1500",
      image: "/images/heaters/bulb-heater.jpeg",
      features: ["Quick Warmup", "Adjustable Settings", "Portable"]
    },
    {
      id: 3,
      name: "Mushroom heater",
      category: "Heating",
      price: "₹1200",
      image: "/images/heaters/mushroom-heater.jpeg",
      features: ["Space Saving", "Quiet Operation", "Eco Friendly"]
    },
    {
      id: 4,
      name: "Electrical heater",
      category: "Heating",
      price: "₹2000",
      image: "/images/heaters/electrical-heater.jpeg",
      features: ["Digital Control", "Overheat Protection", "Remote Control"]
    },
    {
      id: 10,
      name: "Blower Heater",
      category: "Heating",
      price: "₹1800",
      image: "/images/heaters/blower-heater.jpeg",
      features: ["Powerful Airflow", "Quick Heating", "Adjustable Settings"]
    },
    {
      id: 11,
      name: "Ceramic Heater",
      category: "Heating",
      price: "₹1700",
      image: "/images/heaters/ceramic-heater.jpeg",
      features: ["Even Heat Distribution", "Safety Features", "Energy Efficient"]
    },
    {
      id: 12,
      name: "Infrared Heater",
      category: "Heating",
      price: "₹1900",
      image: "/images/heaters/infrared-heater.jpeg",
      features: ["Instant Heat", "Directional Heating", "Quiet Operation"]
    },
    {
      id: 13,
      name: "Oil Filled Heater",
      category: "Heating",
      price: "₹1600",
      image: "/images/heaters/oil-filled-heater.jpeg",
      features: ["Long Lasting Heat", "Thermostat Control", "Silent Operation"]
    },
    {
      id: 14,
      name: "Panel Heater",
      category: "Heating",
      price: "₹1500",
      image: "/images/heaters/panel-heater.jpeg",
      features: ["Slim Design", "Wall Mountable", "Energy Efficient"]
    },
    {
      id: 15,
      name: "Radiant Heater",
      category: "Heating",
      price: "₹1400",
      image: "/images/heaters/radiant-heater.jpeg",
      features: ["Spot Heating", "Instant Warmth", "Durable Construction"]
    },
    {
      id: 5,
      name: "Table ac - 4 ton",
      category: "Cooling",
      price: "₹5000",
      image: "/images/acs/table-ac-4ton.jpeg",
      features: ["Inverter Tech", "WiFi Enabled", "Air Purifier"]
    },
    {
      id: 6,
      name: "Durable ac 8:30 ton",
      category: "Cooling",
      price: "₹8500",
      image: "/images/acs/durable-ac-8to30ton.jpeg",
      features: ["Commercial Grade", "Dual Zones", "Thermostat Control"]
    },
    {
      id: 7,
      name: "Table ac - 3 ton",
      category: "Cooling",
      price: "₹4000",
      image: "/images/acs/table-ac-3ton.jpeg",
      features: ["Energy Efficient", "Smart Control", "Low Noise"]
    },
    {
      id: 21,
      name: "Split AC",
      category: "Cooling",
      price: "₹6000",
      image: "/images/acs/split-ac.jpeg",
      features: ["Quiet Operation", "Energy Efficient", "Remote Control"]
    },
    {
      id: 22,
      name: "Window AC",
      category: "Cooling",
      price: "₹3500",
      image: "/images/acs/window-ac.jpeg",
      features: ["Compact Design", "Easy Installation", "Affordable"]
    },
    {
      id: 23,
      name: "Portable AC",
      category: "Cooling",
      price: "₹4500",
      image: "/images/acs/portable-ac.jpeg",
      features: ["Mobile Unit", "Flexible Placement", "Built-in Handle"]
    },
    {
      id: 8,
      name: "Mist fan",
      category: "Cooling",
      price: "₹600 per peace",
      image: "/images/coolers/fan.jpeg",
      features: ["5 Speed Control", "LED Light", "Silent Motor"]
    },
    {
      id: 9,
      name: "Cooler",
      category: "Cooling",
      price: "₹1000 rupees per pees",
      image: "/images/coolers/evaporative-cooler.jpeg",
      features: ["Water Tank", "Multi-Speed", "Air Filtration"]
    },
    {
      id: 24,
      name: "Fan Cooler",
      category: "Cooling",
      price: "₹1200",
      image: "/images/coolers/fan-cooler.jpeg",
      features: ["Combined Cooling", "Oscillating", "Adjustable Height"]
    }
  ];

  // Add scroll animation effect
  useEffect(() => {
    const handleScroll = () => {
      const cards = document.querySelectorAll('.pricing-card');
      cards.forEach(card => {
        const cardTop = card.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (cardTop < windowHeight * 0.8) {
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Trigger on initial load
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="pricing-page">
      <section className="page-header">
        <div className="container">
          <h1>Complete Equipment Rental Pricing</h1>
          <p>Premium quality equipment for all your event needs</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-title">
            <h2>Our Premium Equipment Collection</h2>
            <p>All equipment comes with professional setup and maintenance</p>
          </div>

          <div className="filter-buttons">
            <button className="filter-btn active" data-filter="all">All Equipment</button>
            <button className="filter-btn" data-filter="heating">Heating</button>
            <button className="filter-btn" data-filter="cooling">Cooling</button>
            <button className="filter-btn" data-filter="ventilation">Ventilation</button>
          </div>

          <div className="pricing-grid">
            {products.map((product) => (
              <div key={product.id} className="pricing-card card" data-category={product.category.toLowerCase()}>
                <div className="product-badge">{product.category}</div>
                <div className="product-image">
                  <img src={product.image} alt={product.name} loading="lazy" />
                </div>
                <div className="product-info">
                  <h3>{product.name}</h3>
                  <ul className="product-features">
                    {product.features.map((feature, index) => (
                      <li key={index}>✓ {feature}</li>
                    ))}
                  </ul>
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

export default EquipmentPricing;