import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const PaymentSuccess = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const { orderId, delivery, isCOD } = location.state || {};

    useEffect(() => {
        if (!orderId) {
            navigate('/');
        }
    }, [orderId, navigate]);

    if (!orderId) return null;

    return (
        <div className="section-wrap" style={{ textAlign: 'center', minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ fontSize: '64px', marginBottom: '24px' }}>🎉</div>
            <h2 className="section-title" style={{ marginBottom: '16px' }}>
                {isCOD ? 'Order Placed Successfully!' : 'Payment Successful!'}
            </h2>
            <p style={{ fontSize: '16px', color: 'var(--mid)', marginBottom: '32px', maxWidth: '500px' }}>
                {isCOD ? 'Pay on delivery.' : 'Thank you for your order! Your payment has been processed successfully.'}
            </p>

            <div style={{ background: 'var(--bg2)', padding: '32px', borderRadius: '12px', width: '100%', maxWidth: '400px', marginBottom: '32px', textAlign: 'left' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', paddingBottom: '16px', borderBottom: '1px solid var(--border)' }}>
                    <span style={{ color: 'var(--mid)', fontSize: '14px' }}>Order ID</span>
                    <span style={{ fontWeight: '600', color: 'var(--dark)' }}>{orderId}</span>
                </div>
                {delivery && (
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ color: 'var(--mid)', fontSize: '14px' }}>Estimated Delivery</span>
                        <span style={{ fontWeight: '600', color: 'var(--dark)' }}>
                            {new Date(delivery).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                        </span>
                    </div>
                )}
            </div>

            <div style={{ display: 'flex', gap: '16px' }}>
                <button 
                    className="btn-filled" 
                    onClick={() => navigate('/profile')} 
                    style={{ padding: '12px 24px' }}
                >
                    View Order History
                </button>
                <button 
                    className="btn-outline" 
                    onClick={() => navigate('/shop')} 
                    style={{ padding: '12px 24px', background: 'transparent', border: '1px solid var(--dark)', color: 'var(--dark)', cursor: 'pointer', fontWeight: '600' }}
                >
                    Continue Shopping
                </button>
            </div>
        </div>
    );
};

export default PaymentSuccess;
