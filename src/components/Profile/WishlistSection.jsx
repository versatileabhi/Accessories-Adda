import React, { useState, useEffect } from 'react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';

const WishlistSection = () => {
    const [wishlist, setWishlist] = useState([]);
    const [loading, setLoading] = useState(true);
    const { addToCart } = useCart();

    useEffect(() => {
        // Mock wishlist data - Replace with API call
        const mockWishlist = [
            {
                id: 1,
                name: 'Premium Wireless Headphones',
                price: 1299,
                originalPrice: 1799,
                image: '/images/placeholder.jpg',
                rating: 4.5,
                reviews: 128,
            },
            {
                id: 2,
                name: 'Phone Case - Leather',
                price: 499,
                originalPrice: 699,
                image: '/images/placeholder.jpg',
                rating: 4.2,
                reviews: 64,
            },
            {
                id: 3,
                name: 'USB Type-C Cable',
                price: 199,
                originalPrice: 299,
                image: '/images/placeholder.jpg',
                rating: 4.8,
                reviews: 256,
            },
        ];

        setWishlist(mockWishlist);
        setLoading(false);
    }, []);

    const handleAddToCart = (product) => {
        addToCart(product);
        alert(`${product.name} added to cart!`);
    };

    const handleRemoveFromWishlist = (id) => {
        setWishlist(wishlist.filter(item => item.id !== id));
    };

    if (loading) {
        return <div style={{ textAlign: 'center', padding: '32px' }}>Loading wishlist...</div>;
    }

    if (wishlist.length === 0) {
        return (
            <div style={{ textAlign: 'center', padding: '48px 24px' }}>
                <div style={{ fontSize: '48px', marginBottom: '16px' }}>❤️</div>
                <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px' }}>Your Wishlist is Empty</h3>
                <p style={{ fontSize: '14px', color: 'var(--mid)' }}>Add items to your wishlist to save them for later</p>
            </div>
        );
    }

    return (
        <div>
            <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '24px' }}>
                Your Wishlist ({wishlist.length} items)
            </h3>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
                gap: '20px',
            }}>
                {wishlist.map((product) => (
                    <div
                        key={product.id}
                        style={{
                            background: 'var(--white)',
                            border: '1px solid var(--border)',
                            borderRadius: '8px',
                            overflow: 'hidden',
                            display: 'flex',
                            flexDirection: 'column',
                            transition: 'all 0.3s ease',
                            cursor: 'pointer',
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
                            e.currentTarget.style.transform = 'translateY(-4px)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.boxShadow = 'none';
                            e.currentTarget.style.transform = 'translateY(0)';
                        }}
                    >
                        {/* Image Container */}
                        <div style={{
                            position: 'relative',
                            paddingBottom: '100%',
                            overflow: 'hidden',
                            background: 'var(--bg2)',
                        }}>
                            <img
                                src={product.image}
                                alt={product.name}
                                style={{
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'cover',
                                }}
                            />

                            {/* Discount Badge */}
                            {product.originalPrice > product.price && (
                                <div style={{
                                    position: 'absolute',
                                    top: '8px',
                                    right: '8px',
                                    background: '#dc2626',
                                    color: 'white',
                                    padding: '4px 8px',
                                    borderRadius: '4px',
                                    fontSize: '12px',
                                    fontWeight: '600',
                                }}>
                                    -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                                </div>
                            )}

                            {/* Remove Button */}
                            <button
                                onClick={() => handleRemoveFromWishlist(product.id)}
                                style={{
                                    position: 'absolute',
                                    top: '8px',
                                    left: '8px',
                                    background: 'white',
                                    border: 'none',
                                    width: '36px',
                                    height: '36px',
                                    borderRadius: '50%',
                                    cursor: 'pointer',
                                    fontSize: '18px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                                }}
                                title="Remove from wishlist"
                            >
                                ♥️
                            </button>
                        </div>

                        {/* Product Info */}
                        <div style={{ padding: '16px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                            <h4 style={{
                                fontSize: '13px',
                                fontWeight: '600',
                                marginBottom: '8px',
                                lineHeight: '1.4',
                                minHeight: '32px',
                            }}>
                                {product.name}
                            </h4>

                            {/* Rating */}
                            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '8px' }}>
                                <div style={{ fontSize: '12px' }}>
                                    {'⭐'.repeat(Math.floor(product.rating))}
                                </div>
                                <span style={{ fontSize: '11px', color: 'var(--mid)' }}>
                                    {product.rating} ({product.reviews})
                                </span>
                            </div>

                            {/* Price */}
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                                <span style={{ fontSize: '14px', fontWeight: '700', color: 'var(--dark)' }}>
                                    ₹{product.price}
                                </span>
                                {product.originalPrice > product.price && (
                                    <span style={{ fontSize: '12px', color: 'var(--light)', textDecoration: 'line-through' }}>
                                        ₹{product.originalPrice}
                                    </span>
                                )}
                            </div>

                            {/* Buttons */}
                            <div style={{ display: 'flex', gap: '8px', marginTop: 'auto' }}>
                                <button
                                    onClick={() => handleAddToCart(product)}
                                    style={{
                                        flex: 1,
                                        padding: '10px 12px',
                                        background: 'var(--dark)',
                                        color: 'white',
                                        border: 'none',
                                        borderRadius: '4px',
                                        cursor: 'pointer',
                                        fontSize: '12px',
                                        fontWeight: '600',
                                    }}
                                >
                                    🛒 Add to Cart
                                </button>
                                <button
                                    onClick={() => handleRemoveFromWishlist(product.id)}
                                    style={{
                                        flex: 1,
                                        padding: '10px 12px',
                                        background: 'var(--border)',
                                        color: 'var(--dark)',
                                        border: 'none',
                                        borderRadius: '4px',
                                        cursor: 'pointer',
                                        fontSize: '12px',
                                        fontWeight: '600',
                                    }}
                                >
                                    Remove
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default WishlistSection;
