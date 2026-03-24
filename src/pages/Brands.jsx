import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllBrands, getBrandsWithCounts, getProductsByBrand } from '../services/productService';
import '../styles/Brands.css';

const Brands = () => {
  const navigate = useNavigate();
  const [selectedBrand, setSelectedBrand] = useState(null);

  const brands = useMemo(() => getAllBrands(), []);
  const brandsWithCounts = useMemo(() => getBrandsWithCounts(), []);

  const handleBrandClick = (brand) => {
    // Redirect to shop filtered by brand
    navigate(`/shop?brand=${encodeURIComponent(brand)}`);
  };

  return (
    <div className="brands-page">
      {/* Hero Section */}
      <div className="brands-hero">
        <div className="brands-hero-content">
          <h1>Our Brands</h1>
          <p>Discover premium accessories from leading brands around the world</p>
        </div>
      </div>

      {/* Infinite Marquee Section */}
      <div className="brands-marquee-section">
        <div className="marquee-container">
          {/* Top Row - Scrolling Left */}
          <div className="marquee-wrapper">
            <div className="marquee marquee-left">
              {brands.map((brand, idx) => (
                <button
                  key={`${idx}-1`}
                  className="brand-card"
                  onClick={() => handleBrandClick(brand)}
                  title={brand}
                >
                  <div className="brand-card-content">
                    <div className="brand-name">{brand}</div>
                  </div>
                </button>
              ))}
              {/* Duplicate for seamless loop */}
              {brands.map((brand, idx) => (
                <button
                  key={`${idx}-1-dup`}
                  className="brand-card"
                  onClick={() => handleBrandClick(brand)}
                  title={brand}
                >
                  <div className="brand-card-content">
                    <div className="brand-name">{brand}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Bottom Row - Scrolling Right */}
          <div className="marquee-wrapper">
            <div className="marquee marquee-right">
              {brands.map((brand, idx) => (
                <button
                  key={`${idx}-2`}
                  className="brand-card"
                  onClick={() => handleBrandClick(brand)}
                  title={brand}
                >
                  <div className="brand-card-content">
                    <div className="brand-name">{brand}</div>
                  </div>
                </button>
              ))}
              {/* Duplicate for seamless loop */}
              {brands.map((brand, idx) => (
                <button
                  key={`${idx}-2-dup`}
                  className="brand-card"
                  onClick={() => handleBrandClick(brand)}
                  title={brand}
                >
                  <div className="brand-card-content">
                    <div className="brand-name">{brand}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Info Section */}
      <div className="brands-info-section">
        <div className="brands-info-container">
          <h2>Browse by Brand</h2>
          <p>Click any brand above or select from the list below to explore all products</p>

          <div className="brands-grid">
            {brandsWithCounts.map((brand) => (
              <button
                key={brand.name}
                className="brand-grid-card"
                onClick={() => handleBrandClick(brand.name)}
              >
                <div className="brand-grid-header">
                  <h3>{brand.name}</h3>
                </div>
                <div className="brand-grid-stats">
                  <div className="stat">
                    <span className="stat-label">Products</span>
                    <span className="stat-value">{brand.productCount}</span>
                  </div>
                  <div className="stat">
                    <span className="stat-label">Avg Rating</span>
                    <span className="stat-value">★ {brand.averageRating}</span>
                  </div>
                </div>
                <button className="brand-explore-btn">Explore →</button>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Brands;
