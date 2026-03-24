import React, { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import productsData from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import ProductCard from '../components/ProductCard';

const ProductDetail = () => {
    const { slug } = useParams();
    const { addToCart } = useCart();
    const { toggleWishlist, isInWishlist } = useWishlist();

    const product = useMemo(() => productsData.find(p => p.slug === slug), [slug]);

    if (!product) {
        return (
            <div className="section-wrap" style={{ textAlign: 'center', padding: '100px 0' }}>
                <h2 className="section-title">Product Not Found</h2>
                <Link to="/shop" className="btn-filled" style={{ marginTop: '24px', display: 'inline-block' }}>Back to Shop</Link>
            </div>
        );
    }

    const getCategoryTheme = (category) => {
        switch (category) {
            case 'Audio': return { emoji: '🎧', bg: 'linear-gradient(145deg,#EDE5D8,#D8CDBC)', unsplash: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format' };
            case 'Photography': return { emoji: '📸', bg: 'linear-gradient(145deg,#D8E5D8,#C4D4C4)', unsplash: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800&auto=format' };
            case 'Chargers': return { emoji: '⚡', bg: 'linear-gradient(145deg,#E5DED8,#CCC3B8)', unsplash: 'https://images.unsplash.com/photo-1619131435213-9134a622a550?w=800&auto=format' };
            case 'Cases & Covers': return { emoji: '📱', bg: 'linear-gradient(145deg,#E0E8E8,#C8D8D8)', unsplash: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800&auto=format' };
            case 'Power Bank': return { emoji: '🔋', bg: 'linear-gradient(145deg,#E8E0D5,#D4C8B8)', unsplash: 'https://images.unsplash.com/photo-1616423641324-54180632490b?w=800&auto=format' };
            default: return { emoji: '✨', bg: 'linear-gradient(145deg,#E8E4D8,#D8D0C0)', unsplash: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format' };
        }
    };

    const theme = getCategoryTheme(product.category);
    const inWishlist = isInWishlist(product.slug);
    const discount = product.originalPrice ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;

    const relatedProducts = useMemo(() => {
        return productsData
            .filter(p => p.category === product.category && p.slug !== product.slug)
            .slice(0, 4);
    }, [product.category, product.slug]);

    return (
        <div className="section-wrap">
            <div style={{ display: 'flex', gap: '8px', fontSize: '12px', color: 'var(--mid)', marginBottom: '32px' }}>
                <Link to="/">Home</Link> / <Link to="/shop">Shop</Link> / <span>{product.name}</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(400px, 1fr) 450px', gap: '64px', marginBottom: '80px' }}>
                {/* Product Images */}
                <div style={{ background: theme.bg, height: '600px', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
                    <img
                        src={product.images && product.images[0] ? product.images[0] : theme.unsplash}
                        alt={`${product.brand} ${product.name}`}
                        loading="lazy"
                        style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: '1', zIndex: 2, position: 'relative' }}
                    />
                    <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', fontSize: '160px', pointerEvents: 'none', opacity: '0.1', zIndex: 1 }}>
                        {theme.emoji}
                    </div>
                </div>

                {/* Product Info */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                            <span style={{ fontSize: '12px', fontWeight: '600', textTransform: 'uppercase', color: 'var(--mid)', letterSpacing: '1px' }}>{product.brand}</span>
                            <div className="p-stars">
                                {'★'.repeat(Math.round(product.ratings))}
                                {'☆'.repeat(5 - Math.round(product.ratings))}
                                <span style={{ marginLeft: '8px' }}>({product.numReviews} Reviews)</span>
                            </div>
                        </div>
                        <h1 className="section-title" style={{ fontSize: '40px', lineHeight: '1.2' }}>{product.name}</h1>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '16px' }}>
                        <span style={{ fontSize: '28px', fontWeight: '600', color: 'var(--dark)' }}>₹{product.price.toLocaleString()}</span>
                        {product.originalPrice && (
                            <>
                                <span style={{ fontSize: '20px', textDecoration: 'line-through', color: 'var(--light)' }}>₹{product.originalPrice.toLocaleString()}</span>
                                <span style={{ background: 'var(--accent)', color: 'white', padding: '4px 8px', fontSize: '12px', fontWeight: '600' }}>SAVE {discount}%</span>
                            </>
                        )}
                    </div>

                    <p style={{ color: 'var(--mid)', lineHeight: '1.6', fontSize: '15px' }}>
                        {product.description}
                    </p>

                    <div style={{ padding: '24px 0', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--border)', width: 'fit-content' }}>
                                <button style={{ padding: '12px 20px', background: 'none', border: 'none', cursor: 'pointer' }}>-</button>
                                <span style={{ padding: '0 16px', fontWeight: '500' }}>1</span>
                                <button style={{ padding: '12px 20px', background: 'none', border: 'none', cursor: 'pointer' }}>+</button>
                            </div>
                            <button
                                onClick={() => addToCart(product)}
                                className="btn-filled"
                                style={{ flex: 1, height: '48px' }}
                            >
                                Add to Cart
                            </button>
                        </div>
                        <button
                            onClick={() => toggleWishlist(product)}
                            style={{
                                padding: '14px',
                                background: inWishlist ? 'var(--dark)' : 'none',
                                color: inWishlist ? 'white' : 'var(--dark)',
                                border: '1px solid var(--dark)',
                                fontWeight: '600',
                                textTransform: 'uppercase',
                                letterSpacing: '1px',
                                cursor: 'pointer',
                                transition: 'all 0.3s'
                            }}
                        >
                            {inWishlist ? '♥ In Wishlist' : '♡ Add to Wishlist'}
                        </button>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <div style={{ display: 'flex', gap: '12px', fontSize: '14px' }}>
                            <span style={{ fontWeight: '600', width: '80px' }}>Category:</span>
                            <span style={{ color: 'var(--mid)' }}>{product.category}</span>
                        </div>
                        <div style={{ display: 'flex', gap: '12px', fontSize: '14px' }}>
                            <span style={{ fontWeight: '600', width: '80px' }}>Sub-Cat:</span>
                            <span style={{ color: 'var(--mid)' }}>{product.subCategory}</span>
                        </div>
                        <div style={{ display: 'flex', gap: '12px', fontSize: '14px' }}>
                            <span style={{ fontWeight: '600', width: '80px' }}>Stock:</span>
                            <span style={{ color: product.stock > 0 ? '#10b981' : '#ef4444', fontWeight: '500' }}>
                                {product.stock > 0 ? `In Stock (${product.stock} units)` : 'Out of Stock'}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Related Products */}
            {relatedProducts.length > 0 && (
                <div style={{ borderTop: '1px solid var(--border)', paddingTop: '64px' }}>
                    <div className="section-top" style={{ marginBottom: '40px' }}>
                        <div>
                            <div className="section-label">You Might Also Like</div>
                            <h2 className="section-title">Related Products</h2>
                        </div>
                        <Link to="/shop" className="view-all-link">Shop More →</Link>
                    </div>
                    <div className="products-masonry">
                        {relatedProducts.map(relProduct => (
                            <ProductCard key={relProduct.slug} product={relProduct} />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProductDetail;
