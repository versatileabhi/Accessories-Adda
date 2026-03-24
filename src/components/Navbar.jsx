import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const Navbar = () => {
    const { user, logout } = useAuth();
    const { cartItems } = useCart();
    const { wishlistItems } = useWishlist();
    const [searchQuery, setSearchQuery] = useState('');
    const [showUserMenu, setShowUserMenu] = useState(false);
    const navigate = useNavigate();

    const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
    const wishlistCount = wishlistItems.length;

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
            setSearchQuery('');
        }
    };

    const handleProfileClick = () => {
        navigate('/profile');
        setShowUserMenu(false);
    };

    const handleLogout = () => {
        logout();
        setShowUserMenu(false);
        navigate('/');
    };

    return (
        <>
            <div className="announce-bar">
                Free Delivery on orders above ₹499 &nbsp;·&nbsp; <strong>Use Code ADDA20</strong> for extra 20% off &nbsp;·&nbsp; Easy 7-Day Returns
            </div>

            <style>
                {`
                    .navbar-logo-image {
                        height: 48px;
                        width: auto;
                        object-fit: contain;
                        mix-blend-mode: multiply;
                    }
                    @media (max-width: 768px) {
                        .navbar-logo-image {
                            height: 36px;
                        }
                    }
                `}
            </style>

            <nav className="navbar">
                <Link to="/" className="nav-logo" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <img src="https://i.ibb.co/bj5RHzt9/aalogo.png" alt="Accessories Adda Logo" className="navbar-logo-image" />
                    Accessories<span>Adda</span>
                </Link>
                <ul className="nav-center">
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/shop">Shop</Link></li>
                    <li><Link to="/brands">Brands</Link></li>
                    <li><Link to="/shop">Deals</Link></li>
                    <li><Link to="/blog">Blog</Link></li>
                </ul>
                <div className="nav-right">
                    <form onSubmit={handleSearch} className="nav-search-form">
                        <input
                            type="text"
                            placeholder="Search products..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="nav-search-input"
                        />
                        <button type="submit" className="nav-icon-btn">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /></svg>
                        </button>
                    </form>
                    <Link to="/shop" className="nav-icon" style={{ position: 'relative' }} title="Wishlist">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" /></svg>
                        {wishlistCount > 0 && <span className="cart-count" style={{ background: 'var(--accent)' }}>{wishlistCount}</span>}
                    </Link>
                    <Link to="/cart" className="nav-icon" style={{ position: 'relative' }} title="Cart">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" /></svg>
                        {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
                    </Link>
                    {user ? (
                        <div style={{ position: 'relative' }}>
                            <div 
                                className="nav-icon" 
                                onClick={() => setShowUserMenu(!showUserMenu)}
                                style={{ cursor: 'pointer', overflow: 'hidden', padding: user.photoURL ? '0' : '', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                                title="User Menu"
                            >
                                {user.photoURL ? (
                                    <img src={user.photoURL} alt={user.name} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} />
                                ) : (
                                    <span style={{ fontSize: '11px', fontWeight: '600' }}>{user.name?.charAt(0).toUpperCase()}</span>
                                )}
                            </div>
                            {showUserMenu && (
                                <div style={{
                                    position: 'absolute',
                                    top: '40px',
                                    right: '0',
                                    background: 'white',
                                    border: '1px solid var(--border)',
                                    borderRadius: '8px',
                                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                                    zIndex: 1000,
                                    minWidth: '200px',
                                }}>
                                    <div style={{ padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
                                        <div style={{ padding: '0 16px', fontSize: '12px', color: 'var(--text-secondary)' }}>Welcome</div>
                                        <div style={{ padding: '4px 16px', fontSize: '14px', fontWeight: '600', color: 'var(--text)' }}>{user.name}</div>
                                        <div style={{ padding: '0 16px', fontSize: '12px', color: 'var(--text-secondary)' }}>{user.email}</div>
                                    </div>
                                    <button
                                        onClick={() => { setShowUserMenu(false); navigate('/profile'); }}
                                        style={{
                                            display: 'block',
                                            width: '100%',
                                            padding: '12px 16px',
                                            border: 'none',
                                            background: 'none',
                                            textAlign: 'left',
                                            color: 'var(--text)',
                                            cursor: 'pointer',
                                            fontSize: '14px',
                                            borderBottom: '1px solid var(--border)',
                                            transition: 'background 0.2s'
                                        }}
                                        onMouseEnter={(e) => e.target.style.background = '#f5f5f5'}
                                        onMouseLeave={(e) => e.target.style.background = 'none'}
                                    >
                                        👤 My Profile
                                    </button>
                                    <button
                                        onClick={() => { setShowUserMenu(false); navigate('/profile', { state: { tab: 'orders' } }); }}
                                        style={{
                                            display: 'block',
                                            width: '100%',
                                            padding: '12px 16px',
                                            border: 'none',
                                            background: 'none',
                                            textAlign: 'left',
                                            color: 'var(--text)',
                                            cursor: 'pointer',
                                            fontSize: '14px',
                                            borderBottom: '1px solid var(--border)',
                                            transition: 'background 0.2s'
                                        }}
                                        onMouseEnter={(e) => e.target.style.background = '#f5f5f5'}
                                        onMouseLeave={(e) => e.target.style.background = 'none'}
                                    >
                                        📦 My Orders
                                    </button>
                                    <button
                                        onClick={() => { setShowUserMenu(false); navigate('/profile', { state: { tab: 'addresses' } }); }}
                                        style={{
                                            display: 'block',
                                            width: '100%',
                                            padding: '12px 16px',
                                            border: 'none',
                                            background: 'none',
                                            textAlign: 'left',
                                            color: 'var(--text)',
                                            cursor: 'pointer',
                                            fontSize: '14px',
                                            borderBottom: '1px solid var(--border)',
                                            transition: 'background 0.2s'
                                        }}
                                        onMouseEnter={(e) => e.target.style.background = '#f5f5f5'}
                                        onMouseLeave={(e) => e.target.style.background = 'none'}
                                    >
                                        📍 Saved Addresses
                                    </button>
                                    <button
                                        onClick={handleLogout}
                                        style={{
                                            display: 'block',
                                            width: '100%',
                                            padding: '12px 16px',
                                            border: 'none',
                                            background: 'none',
                                            textAlign: 'left',
                                            color: 'var(--text)',
                                            cursor: 'pointer',
                                            fontSize: '14px',
                                            transition: 'background 0.2s'
                                        }}
                                        onMouseEnter={(e) => e.target.style.background = '#f5f5f5'}
                                        onMouseLeave={(e) => e.target.style.background = 'none'}
                                    >
                                        🚪 Logout
                                    </button>
                                </div>
                            )}
                        </div>
                    ) : (
                        <Link to="/login" className="nav-icon">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
                        </Link>
                    )}
                </div>
            </nav>
        </>
    );
};

export default Navbar;
