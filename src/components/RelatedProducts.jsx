import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { getProductsByCategories, getProductsByBrand } from '../services/productService';
import '../styles/Blog.css';

const RelatedProducts = ({ products: relatedProductCategories = [], brand = null }) => {
  // Fetch products dynamically based on categories or brand
  const relatedProducts = useMemo(() => {
    if (brand) {
      // If brand is specified, get products from that brand
      return getProductsByBrand(brand, 6);
    } else if (relatedProductCategories && relatedProductCategories.length > 0) {
      // Get products from related categories
      return getProductsByCategories(relatedProductCategories, 6);
    }
    return [];
  }, [relatedProductCategories, brand]);

  if (relatedProducts.length === 0) {
    return null;
  }

  return (
    <section className="related-products-section">
      <div className="related-products-container">
        <div className="related-products-header">
          <h2>Explore Related Products</h2>
          <p>Find the accessories mentioned in this article</p>
        </div>

        <div className="related-products-grid">
          {relatedProducts.map((product) => (
            <Link 
              key={product.slug} 
              to={`/product/${product.slug}`}
              className="related-product-card"
            >
              <div className="related-product-image">
                <img 
                  src={product.images[0]} 
                  alt={product.name}
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/300x300?text=No+Image';
                  }}
                />
                {product.originalPrice > product.price && (
                  <div className="related-product-discount">
                    -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                  </div>
                )}
              </div>
              <div className="related-product-info">
                <h3>{product.name}</h3>
                <div className="related-product-brand">
                  {product.brand}
                </div>
                <div className="related-product-rating">
                  <span className="stars">★ {product.ratings}</span>
                  <span className="reviews">({product.numReviews})</span>
                </div>
                <div className="related-product-price">
                  <span className="price">₹{product.price.toLocaleString('en-IN')}</span>
                  {product.originalPrice > product.price && (
                    <span className="original-price">₹{product.originalPrice.toLocaleString('en-IN')}</span>
                  )}
                </div>
                <div className="related-product-stock">
                  {product.stock > 10 ? (
                    <span className="in-stock">In Stock</span>
                  ) : product.stock > 0 ? (
                    <span className="low-stock">{product.stock} left</span>
                  ) : (
                    <span className="out-of-stock">Out of Stock</span>
                  )}
                </div>
                <button className="related-product-btn">View Product →</button>
              </div>
            </Link>
          ))}
        </div>

        <div className="related-products-footer">
          <Link to="/shop" className="view-all-products-btn">
            Browse All Products →
          </Link>
        </div>
      </div>
    </section>
  );
};

export default RelatedProducts;
