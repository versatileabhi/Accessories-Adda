import React, { useState, useMemo, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import productsData from '../data/products';

const Shop = () => {
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const searchFromUrl = queryParams.get('search') || '';

    const [searchQuery, setSearchQuery] = useState(searchFromUrl);
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [selectedBrand, setSelectedBrand] = useState('All');
    const [sortBy, setSortBy] = useState('Featured');

    useEffect(() => {
        if (searchFromUrl) {
            setSearchQuery(searchFromUrl);
        }
    }, [searchFromUrl]);

    const categories = useMemo(() => ['All', ...new Set(productsData.map(p => p.category))], []);
    const brands = useMemo(() => ['All', ...new Set(productsData.map(p => p.brand))], []);

    const filteredProducts = useMemo(() => {
        let result = [...productsData];

        if (selectedCategory !== 'All') {
            result = result.filter(p => p.category === selectedCategory);
        }

        if (selectedBrand !== 'All') {
            result = result.filter(p => p.brand === selectedBrand);
        }

        if (searchQuery) {
            result = result.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
        }

        if (sortBy === 'Price: Low to High') {
            result.sort((a, b) => a.price - b.price);
        } else if (sortBy === 'Price: High to Low') {
            result.sort((a, b) => b.price - a.price);
        } else if (sortBy === 'Newest Arrivals') {
            result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        }

        return result;
    }, [searchQuery, selectedCategory, selectedBrand, sortBy]);

    return (
        <div className="section-wrap">
            <div className="section-top">
                <div>
                    <div className="section-label">Explore Our Collection</div>
                    <h2 className="section-title">Shop All Products</h2>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', gap: '48px', marginTop: '40px' }}>
                {/* Sidebar Filters */}
                <aside style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                    <div>
                        <h3 style={{ fontSize: '12px', fontWeight: '600', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '1px' }}>Search</h3>
                        <div style={{ position: 'relative' }}>
                            <input
                                type="text"
                                placeholder="Searching for..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                style={{ width: '100%', padding: '12px', border: '1px solid var(--border)', outline: 'none', fontFamily: 'var(--font-body)', fontSize: '13px' }}
                            />
                        </div>
                    </div>

                    <div>
                        <h3 style={{ fontSize: '12px', fontWeight: '600', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '1px' }}>Categories</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            {categories.map(cat => (
                                <label key={cat} style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', fontSize: '14px', color: selectedCategory === cat ? 'var(--dark)' : 'var(--mid)' }}>
                                    <input type="radio" name="category" checked={selectedCategory === cat} onChange={() => setSelectedCategory(cat)} style={{ accentColor: 'var(--dark)' }} />
                                    {cat}
                                </label>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 style={{ fontSize: '12px', fontWeight: '600', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '1px' }}>Brands</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            {brands.map(brand => (
                                <label key={brand} style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', fontSize: '14px', color: selectedBrand === brand ? 'var(--dark)' : 'var(--mid)' }}>
                                    <input type="radio" name="brand" checked={selectedBrand === brand} onChange={() => setSelectedBrand(brand)} style={{ accentColor: 'var(--dark)' }} />
                                    {brand}
                                </label>
                            ))}
                        </div>
                    </div>
                </aside>

                {/* Main Content */}
                <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                        <span style={{ fontSize: '13px', color: 'var(--mid)' }}>Showing {filteredProducts.length} results</span>
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            style={{ padding: '8px 16px', border: '1px solid var(--border)', background: 'none', fontFamily: 'var(--font-body)', fontSize: '13px', outline: 'none' }}
                        >
                            <option>Featured</option>
                            <option>Price: Low to High</option>
                            <option>Price: High to Low</option>
                            <option>Newest Arrivals</option>
                        </select>
                    </div>

                    <div className="products-masonry">
                        {filteredProducts.map(product => (
                            <ProductCard key={product.slug} product={product} />
                        ))}
                    </div>

                    {filteredProducts.length === 0 && (
                        <div style={{ textAlign: 'center', padding: '100px 0' }}>
                            <h3 style={{ fontSize: '20px', color: 'var(--mid)', fontWeight: '400' }}>No products found matching your filters.</h3>
                            <button
                                onClick={() => { setSearchQuery(''); setSelectedCategory('All'); setSelectedBrand('All'); }}
                                style={{ marginTop: '24px', textDecoration: 'underline', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--dark)', fontWeight: '500' }}
                            >
                                Clear all filters
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Shop;
