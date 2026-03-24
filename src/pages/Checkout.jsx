import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { db } from '../services/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

const API_URL = 'http://localhost:5000/api/razorpay';

const loadRazorpayScript = () => {
    return new Promise((resolve) => {
        if (document.getElementById('razorpay-script')) {
            return resolve(true);
        }
        const script = document.createElement('script');
        script.id = 'razorpay-script';
        script.src = 'https://checkout.razorpay.com/v1/checkout.js';
        script.onload = () => resolve(true);
        script.onerror = () => resolve(false);
        document.body.appendChild(script);
    });
};

const Checkout = () => {
    const { cartItems, cartTotal, clearCart } = useCart();
    const { user, authUser } = useAuth();
    const navigate = useNavigate();

    const [processing, setProcessing] = useState(false);
    const [error, setError] = useState('');
    const [paymentMethod, setPaymentMethod] = useState('razorpay');
    const [form, setForm] = useState({
        firstName: '', lastName: '', address: '', city: '', pincode: '',
    });

    const shipping = cartTotal > 499 ? 0 : 49;
    const total = cartTotal + shipping;

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handlePayment = async (e) => {
        e.preventDefault();
        setError('');

        // Validate shipping form first
        const { firstName, lastName, address, city, pincode } = form;
        if (!firstName || !lastName || !address || !city || !pincode) {
            setError('Please fill in all shipping details.');
            return;
        }

        setProcessing(true);

        const saveOrderToFirebase = async (paymentId = null, orderId = null, isCOD = false) => {
            if (!user) return null;
            try {
                // Generate a short ID for display like ORD-001234
                const shortId = `ORD-${Math.floor(100000 + Math.random() * 900000)}`;
                const estDelivery = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();
                const orderRef = await addDoc(collection(db, 'orders'), {
                    userId: user.uid,
                    id: shortId,
                    items: cartItems.map(item => ({
                        name: item.name,
                        price: item.price,
                        image: item.images?.[0] || '/images/placeholder.jpg',
                        qty: item.quantity,
                        size: item.size || null,
                    })),
                    total: total,
                    shippingAddress: `${firstName} ${lastName}, ${address}, ${city} - ${pincode}`,
                    paymentMethod: isCOD ? 'Cash on Delivery' : (paymentId ? 'Razorpay' : 'Razorpay (Demo)'),
                    paymentId: paymentId || (isCOD ? 'COD' : 'demo_payment'),
                    razorpayOrderId: orderId || (isCOD ? 'COD' : 'demo_order'),
                    status: isCOD ? 'COD — Payment Pending' : 'Pending',
                    estimatedDelivery: estDelivery,
                    createdAt: serverTimestamp(),
                });
                return { id: orderRef.id, shortId, estimatedDelivery: estDelivery };
            } catch (err) {
                console.error("Error saving order:", err);
                return null;
            }
        };

        if (paymentMethod === 'cod') {
            const result = await saveOrderToFirebase(null, null, true);
            setProcessing(false);
            if (result) {
                clearCart();
                navigate('/payment-success', { state: { orderId: result.shortId, delivery: result.estimatedDelivery, isCOD: true } });
            } else {
                setError('Failed to create order. Please try again.');
            }
            return;
        }

        try {
            // Step 1: Load Razorpay SDK
            const scriptLoaded = await loadRazorpayScript();
            if (!scriptLoaded) {
                setError('Could not load Razorpay. Please check your internet connection.');
                setProcessing(false);
                return;
            }

            // Step 2: Get Razorpay Key from server
            const { data: keyData } = await axios.get(`${API_URL}/key`);

            if (!keyData.key || keyData.key === 'your_razorpay_key_id_here') {
                // Demo mode — Razorpay not yet configured
                const result = await saveOrderToFirebase();
                setProcessing(false);
                setError('');
                if (result) {
                    clearCart();
                    navigate('/payment-success', { state: { orderId: result.shortId, delivery: result.estimatedDelivery } });
                } else {
                    setError('Failed to create demo order. Please check your connection.');
                }
                return;
            }

            // Step 3: Create Razorpay Order on server
            // Get Firebase ID token for authentication
            const idToken = await authUser.getIdToken();
            const config = { headers: { Authorization: `Bearer ${idToken}` } };
            const { data: orderData } = await axios.post(`${API_URL}/create-order`, { amount: total }, config);

            // Step 4: Open Razorpay Checkout Modal
            const options = {
                key: keyData.key,
                amount: orderData.amount,
                currency: orderData.currency,
                name: 'Accessories Adda',
                description: `Order — ${cartItems.length} item(s)`,
                order_id: orderData.id,
                handler: async (response) => {
                    try {
                        // Step 5: Verify payment signature on server
                        const { data: verifyData } = await axios.post(
                            `${API_URL}/verify-payment`,
                            {
                                razorpay_order_id: response.razorpay_order_id,
                                razorpay_payment_id: response.razorpay_payment_id,
                                razorpay_signature: response.razorpay_signature,
                            },
                            config
                        );

                        if (verifyData.verified) {
                            const result = await saveOrderToFirebase(response.razorpay_payment_id, response.razorpay_order_id);
                            if (result) {
                                clearCart();
                                navigate('/payment-success', { state: { orderId: result.shortId, delivery: result.estimatedDelivery } });
                            } else {
                                setError('Payment successful, but order saving failed. Please contact support.');
                            }
                        } else {
                            setError('Payment verification failed. Please contact support.');
                        }
                    } catch (err) {
                        setError('Payment verification failed.');
                    }
                },
                prefill: {
                    name: `${form.firstName} ${form.lastName}`,
                    email: user?.email || '',
                },
                notes: {
                    address: `${form.address}, ${form.city} — ${form.pincode}`,
                },
                theme: {
                    color: '#1a1a1a',
                },
                modal: {
                    ondismiss: () => setProcessing(false),
                },
            };

            const rzp = new window.Razorpay(options);
            rzp.on('payment.failed', (response) => {
                setError('Payment Failed — Try Again');
                setProcessing(false);
            });
            rzp.open();
        } catch (err) {
            setError(err.response?.data?.message || 'Something went wrong. Please try again.');
            setProcessing(false);
        }
    };

    if (cartItems.length === 0) {
        return (
            <div className="section-wrap" style={{ textAlign: 'center', minHeight: '60vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <h2 className="section-title">Your Cart is Empty</h2>
                <button className="btn-filled" onClick={() => navigate('/shop')} style={{ marginTop: '24px', alignSelf: 'center' }}>Continue Shopping</button>
            </div>
        );
    }

    return (
        <div className="section-wrap">
            <h2 className="section-title" style={{ marginBottom: '48px' }}>Checkout</h2>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '48px', alignItems: 'start' }}>
                <form onSubmit={handlePayment} style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>

                    {/* Shipping Info */}
                    <div>
                        <h3 style={{ fontSize: '18px', marginBottom: '20px', fontWeight: '600' }}>Shipping Information</h3>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                            <input name="firstName" value={form.firstName} onChange={handleChange} type="text" placeholder="First Name" style={{ padding: '12px', border: '1px solid var(--border)', outline: 'none', fontFamily: 'var(--font-body)', fontSize: '14px' }} />
                            <input name="lastName" value={form.lastName} onChange={handleChange} type="text" placeholder="Last Name" style={{ padding: '12px', border: '1px solid var(--border)', outline: 'none', fontFamily: 'var(--font-body)', fontSize: '14px' }} />
                            <input name="address" value={form.address} onChange={handleChange} type="text" placeholder="Address" style={{ gridColumn: 'span 2', padding: '12px', border: '1px solid var(--border)', outline: 'none', fontFamily: 'var(--font-body)', fontSize: '14px' }} />
                            <input name="city" value={form.city} onChange={handleChange} type="text" placeholder="City" style={{ padding: '12px', border: '1px solid var(--border)', outline: 'none', fontFamily: 'var(--font-body)', fontSize: '14px' }} />
                            <input name="pincode" value={form.pincode} onChange={handleChange} type="text" placeholder="Pincode" style={{ padding: '12px', border: '1px solid var(--border)', outline: 'none', fontFamily: 'var(--font-body)', fontSize: '14px' }} />
                        </div>
                    </div>

                    {/* Payment Method Info */}
                    <div>
                        <h3 style={{ fontSize: '18px', marginBottom: '16px', fontWeight: '600' }}>Payment Method</h3>
                        
                        {/* Razorpay Option */}
                        <div 
                            onClick={() => setPaymentMethod('razorpay')}
                            style={{ padding: '20px', border: paymentMethod === 'razorpay' ? '2px solid var(--dark)' : '1px solid var(--border)', background: paymentMethod === 'razorpay' ? 'var(--bg2)' : 'transparent', display: 'flex', alignItems: 'center', gap: '16px', cursor: 'pointer', marginBottom: '12px', borderRadius: '8px' }}
                        >
                            <input type="radio" checked={paymentMethod === 'razorpay'} onChange={() => setPaymentMethod('razorpay')} style={{ accentColor: 'var(--dark)' }} />
                            <div style={{ fontSize: '32px' }}>💳</div>
                            <div>
                                <div style={{ fontWeight: '600', marginBottom: '4px' }}>Razorpay — Secure Checkout</div>
                                {paymentMethod === 'razorpay' && (
                                    <>
                                        <div style={{ fontSize: '12px', color: 'var(--mid)', lineHeight: '1.5' }}>
                                            Pay via UPI, Debit/Credit Card, NetBanking, Wallets & EMI
                                        </div>
                                        <div style={{ display: 'flex', gap: '8px', marginTop: '8px', flexWrap: 'wrap' }}>
                                            {['UPI', 'Visa', 'Mastercard', 'RuPay', 'NetBanking', 'Wallets'].map(m => (
                                                <span key={m} style={{ fontSize: '10px', padding: '2px 8px', border: '1px solid var(--border)', borderRadius: '3px', color: 'var(--mid)', fontWeight: '500' }}>{m}</span>
                                            ))}
                                        </div>
                                    </>
                                )}
                            </div>
                        </div>

                        {/* COD Option */}
                        <div 
                            onClick={() => setPaymentMethod('cod')}
                            style={{ padding: '20px', border: paymentMethod === 'cod' ? '2px solid var(--dark)' : '1px solid var(--border)', background: paymentMethod === 'cod' ? 'var(--bg2)' : 'transparent', display: 'flex', alignItems: 'center', gap: '16px', cursor: 'pointer', borderRadius: '8px' }}
                        >
                            <input type="radio" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} style={{ accentColor: 'var(--dark)' }} />
                            <div style={{ fontSize: '32px' }}>💵</div>
                            <div>
                                <div style={{ fontWeight: '600', marginBottom: '4px' }}>Cash on Delivery</div>
                                {paymentMethod === 'cod' && (
                                    <div style={{ fontSize: '12px', color: 'var(--mid)', lineHeight: '1.5' }}>
                                        Pay when your order arrives at your doorstep
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {error && (
                        <div style={{ color: '#dc2626', fontSize: '13px', padding: '12px', background: '#fef2f2', border: '1px solid #fee2e2', borderRadius: '4px' }}>
                            {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        className="btn-filled"
                        disabled={processing}
                        style={{ width: '100%', padding: '16px', fontSize: '16px' }}
                    >
                        {processing ? '⏳ Processing Payment...' : error ? `🔄 Retry Payment — ₹${total.toLocaleString()}` : paymentMethod === 'cod' ? `✅ Place Order — ₹${total.toLocaleString()} (COD)` : `🔒 Pay ₹${total.toLocaleString()} via Razorpay`}
                    </button>

                    <p style={{ fontSize: '11px', color: 'var(--mid)', textAlign: 'center', marginTop: '-16px' }}>
                        Secured by Razorpay · 256-bit SSL Encryption
                    </p>
                </form>

                {/* Order Summary */}
                <div style={{ background: 'var(--bg2)', padding: '32px', position: 'sticky', top: '100px' }}>
                    <h3 style={{ fontSize: '18px', marginBottom: '24px', fontWeight: '600' }}>Order Summary</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        {cartItems.map(item => (
                            <div key={item.slug} style={{ display: 'flex', gap: '12px', alignItems: 'center', fontSize: '13px' }}>
                                <div style={{ width: '44px', height: '44px', background: item.bg || '#f5f5f5', flexShrink: 0, overflow: 'hidden' }}>
                                    {item.images && item.images[0] && (
                                        <img src={item.images[0]} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} loading="lazy" />
                                    )}
                                </div>
                                <div style={{ flex: 1 }}>
                                    <div style={{ fontWeight: '500', lineHeight: '1.3' }}>{item.name}</div>
                                    <div style={{ color: 'var(--mid)', fontSize: '11px' }}>Qty: {item.quantity}</div>
                                </div>
                                <div style={{ fontWeight: '500', whiteSpace: 'nowrap' }}>₹{(item.price * item.quantity).toLocaleString()}</div>
                            </div>
                        ))}
                    </div>

                    <div style={{ marginTop: '24px', paddingTop: '24px', borderTop: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '14px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span style={{ color: 'var(--mid)' }}>Subtotal</span>
                            <span>₹{cartTotal.toLocaleString()}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span style={{ color: 'var(--mid)' }}>Shipping</span>
                            <span style={{ color: shipping === 0 ? '#16a34a' : 'inherit' }}>
                                {shipping === 0 ? '🎉 Free' : `₹${shipping}`}
                            </span>
                        </div>
                        {shipping > 0 && (
                            <div style={{ fontSize: '11px', color: 'var(--mid)', fontStyle: 'italic' }}>
                                Add ₹{(500 - cartTotal).toLocaleString()} more for free shipping
                            </div>
                        )}
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '700', fontSize: '16px', paddingTop: '12px', borderTop: '1px solid var(--border)', marginTop: '4px' }}>
                            <span>Total</span>
                            <span>₹{total.toLocaleString()}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
