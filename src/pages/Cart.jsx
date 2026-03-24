import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Cart = () => {
    const { cartItems, removeFromCart, updateQuantity, cartTotal } = useCart();

    if (cartItems.length === 0) {
        return (
            <div className="section-wrap" style={{ textAlign: 'center', minHeight: '60vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <h2 className="section-title">Your Cart is Empty</h2>
                <p style={{ color: 'var(--mid)', marginTop: '16px', marginBottom: '32px' }}>Looks like you haven't added anything to your cart yet.</p>
                <Link to="/shop" className="btn-filled" style={{ width: 'fit-content', margin: '0 auto' }}>Start Shopping</Link>
            </div>
        );
    }

    return (
        <div className="section-wrap">
            <h2 className="section-title" style={{ marginBottom: '48px' }}>Shopping Cart</h2>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '48px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    {cartItems.map(item => (
                        <div key={item.slug} style={{ display: 'flex', gap: '20px', paddingBottom: '24px', borderBottom: '1px solid var(--border)' }}>
                            <div style={{ width: '100px', height: '100px', background: item.bg || '#f5f5f5', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
                                {item.images && item.images[0] ? (
                                    <img
                                        src={item.images[0]}
                                        alt={item.name}
                                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                        loading="lazy"
                                    />
                                ) : (
                                    <span style={{ fontSize: '48px' }}>{item.emoji}</span>
                                )}
                            </div>
                            <div style={{ flex: 1 }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <h3 style={{ fontSize: '16px', fontWeight: '500' }}>{item.name}</h3>
                                    <button onClick={() => removeFromCart(item.slug)} style={{ background: 'none', border: 'none', color: 'var(--light)', fontSize: '18px' }}>×</button>
                                </div>
                                <p style={{ color: 'var(--light)', fontSize: '12px', margin: '4px 0' }}>{item.brand}</p>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--border)' }}>
                                        <button onClick={() => updateQuantity(item.slug, item.quantity - 1)} style={{ padding: '4px 12px', background: 'none', border: 'none' }}>-</button>
                                        <span style={{ padding: '4px 12px', minWidth: '40px', textAlign: 'center' }}>{item.quantity}</span>
                                        <button onClick={() => updateQuantity(item.slug, item.quantity + 1)} style={{ padding: '4px 12px', background: 'none', border: 'none' }}>+</button>
                                    </div>
                                    <span className="p-price">₹{(item.price * item.quantity).toLocaleString()}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div>
                    <div style={{ background: 'var(--bg2)', padding: '32px', position: 'sticky', top: '100px' }}>
                        <h3 style={{ fontSize: '18px', marginBottom: '24px' }}>Order Summary</h3>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                            <span style={{ color: 'var(--mid)' }}>Subtotal</span>
                            <span>₹{cartTotal.toLocaleString()}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                            <span style={{ color: 'var(--mid)' }}>Shipping</span>
                            <span>{cartTotal > 499 ? 'FREE' : '₹49'}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '24px', paddingTop: '24px', borderTop: '1px solid var(--border)', fontWeight: '600', fontSize: '18px' }}>
                            <span>Total</span>
                            <span>₹{(cartTotal > 499 ? cartTotal : cartTotal + 49).toLocaleString()}</span>
                        </div>
                        <Link to="/checkout" className="btn-filled" style={{ width: '100%', marginTop: '32px', textAlign: 'center', display: 'block' }}>Checkout</Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
