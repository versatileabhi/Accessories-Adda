import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { getTrendingProducts, getNewProducts, getFeaturedProducts, getAllBrands } from '../services/productService';

const HeroSlider = () => {
    const trendingProducts = useMemo(() => getTrendingProducts(3), []);
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        if (trendingProducts.length === 0) return;
        const timer = setInterval(() => {
            setCurrent(prev => (prev + 1) % trendingProducts.length);
        }, 5000);
        return () => clearInterval(timer);
    }, [trendingProducts.length]);

    if (trendingProducts.length === 0) return null;

    return (
        <div className="hero-slider">
            {trendingProducts.map((product, index) => (
                <div
                    key={product.slug}
                    className={`hero-slide ${index === current ? 'active' : ''}`}
                >
                    <div className="hero-slide-bg"></div>
                    <img src={product.images[0]} alt={product.name} className="hero-slide-img" loading="lazy" />
                    <div className="hero-slide-card">
                        <span className="hsc-tag">Trending Now</span>
                        <h3 className="hsc-name">{product.name}</h3>
                        <div className="hsc-price">₹{product.price.toLocaleString()}</div>
                        <Link to={`/product/${product.slug}`} className="hsc-link">View Details</Link>
                    </div>
                </div>
            ))}
            <div className="slider-dots">
                {trendingProducts.map((_, idx) => (
                    <div
                        key={idx}
                        className={`slider-dot ${idx === current ? 'active' : ''}`}
                        onClick={() => setCurrent(idx)}
                    ></div>
                ))}
            </div>
        </div>
    );
};

const Home = () => {
    // Fetch products dynamically
    const featuredProducts = useMemo(() => getFeaturedProducts(8), []);
    const newArrivals = useMemo(() => getNewProducts(8), []);
    const brands = useMemo(() => getAllBrands().slice(0, 10), []);

    return (
        <div className="home-wrap">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-left">
                    <div className="hero-eyebrow">Premium Tech Accessories</div>
                    <h1 className="hero-title">Elevate Your <em>Tech</em> Game</h1>
                    <p className="hero-desc">Discover premium accessories designed for the modern minimalist. Quality that transforms your everyday experience.</p>
                    <div className="hero-btns">
                        <Link to="/shop" className="btn-filled">Shop Now</Link>
                        <Link to="/shop" className="btn-ghost" style={{ border: '1.5px solid var(--border)' }}>Explore More</Link>
                    </div>

                    <div className="hero-stats">
                        <div className="hstat-item">
                            <div className="hstat-num">{featuredProducts.length + newArrivals.length}+</div>
                            <div className="hstat-lbl">Curated Items</div>
                        </div>
                        <div className="hstat-item">
                            <div className="hstat-num">{brands.length}+</div>
                            <div className="hstat-lbl">Global Brands</div>
                        </div>
                        <div className="hstat-item">
                            <div className="hstat-num">4.8★</div>
                            <div className="hstat-lbl">Avg. Rating</div>
                        </div>
                    </div>
                </div>
                <div className="hero-right">
                    <HeroSlider />
                </div>
            </section>

            {/* Brands Strip */}
            <section className="brands-section">
                <div className="brands-label">Featured Global Brands</div>
                <div className="brands-track-wrap">
                    <div className="brands-scroll">
                        {[...brands, ...brands].map((brand, i) => (
                            <div key={i} className="brand-pill">{brand}</div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Feature Highlights */}
            <div className="cat-pills-wrap">
                {['Audio', 'Cases', 'Chargers', 'Photography', 'Power', 'More'].map(cat => (
                    <div key={cat} className="cat-pill">
                        <span className="pill-emoji">
                            {cat === 'Audio' ? '🎧' : cat === 'Cases' ? '📱' : cat === 'Chargers' ? '⚡' : cat === 'Photography' ? '📸' : cat === 'Power' ? '🔋' : '✨'}
                        </span>
                        {cat}
                    </div>
                ))}
            </div>

            {/* New Arrivals Section */}
            <section className="section-wrap" style={{ background: '#fcfcfc' }}>
                <div className="section-top">
                    <div>
                        <div className="section-label">LATEST DROPS</div>
                        <h2 className="section-title">New Arrivals</h2>
                    </div>
                    <Link to="/shop" className="view-all-link">Shop New →</Link>
                </div>

                <div className="products-masonry">
                    {newArrivals.map(product => (
                        <ProductCard key={product.slug} product={product} />
                    ))}
                </div>
            </section>

            {/* Trending Section */}
            <section className="section-wrap">
                <div className="section-top">
                    <div>
                        <div className="section-label">Most Wanted</div>
                        <h2 className="section-title">Trending This Week</h2>
                    </div>
                    <Link to="/shop" className="view-all-link">View All Items →</Link>
                </div>

                <div className="products-masonry">
                    {featuredProducts.map(product => (
                        <ProductCard key={product.slug} product={product} />
                    ))}
                </div>
            </section>

            {/* Tagline / Banner */}
            <section className="tagline-section">
                <h2>"Accessories aren't just additions, they're <em>expressions</em> of your style." <span className="tag-icon">✨</span></h2>
            </section>

            {/* Transform Section */}
            <section className="transform-banner">
                <div className="tb-left">
                    <div className="tb-img">🔋</div>
                </div>
                <div className="tb-right">
                    <div className="tb-eyebrow">Our Philosophy</div>
                    <h2>Transform Your <em>Digital</em> Life</h2>
                    <p>
                        We curate only the finest mobile accessories from global brands. Every product is tested for durability, aesthetics, and performance.
                    </p>
                    <Link to="/shop" className="btn-light">Explore Catalog</Link>
                </div>
            </section>

            <div style={{ height: '80px' }}></div>
        </div>
    );
};

export default Home;
