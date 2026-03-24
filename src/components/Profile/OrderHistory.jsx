import React, { useState, useEffect } from 'react';
import { db } from '../../services/firebase';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import { useAuth } from '../../context/AuthContext';

const OrderHistory = () => {
    const { user } = useAuth();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [expandedOrder, setExpandedOrder] = useState(null);

    useEffect(() => {
        if (!user) return;

        const q = query(
            collection(db, 'orders'),
            where('userId', '==', user.uid)
        );

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const fetchedOrders = snapshot.docs.map(doc => {
                const data = doc.data();
                return {
                    id: data.id || doc.id,
                    ...data,
                    date: data.createdAt?.toDate()?.toISOString() || new Date().toISOString()
                };
            });
            
            // Sort locally (most recent first)
            fetchedOrders.sort((a, b) => new Date(b.date) - new Date(a.date));
            
            setOrders(fetchedOrders);
            setLoading(false);
        }, (error) => {
            console.error("Error fetching orders:", error);
            setLoading(false);
        });

        return () => unsubscribe();
    }, [user]);

    const getStatusColor = (status) => {
        switch (status) {
            case 'Delivered':
                return '#16a34a';
            case 'Shipped':
                return '#2563eb';
            case 'Pending':
            case 'COD — Payment Pending':
                return '#ea580c';
            case 'Cancelled':
                return '#dc2626';
            default:
                return '#6b7280';
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'Delivered':
                return '✅';
            case 'Shipped':
                return '📦';
            case 'Pending':
            case 'COD — Payment Pending':
                return '⏳';
            case 'Cancelled':
                return '❌';
            default:
                return '❓';
        }
    };

    if (loading) {
        return <div style={{ textAlign: 'center', padding: '32px' }}>Loading orders...</div>;
    }

    if (orders.length === 0) {
        return (
            <div style={{ textAlign: 'center', padding: '48px 24px' }}>
                <div style={{ fontSize: '48px', marginBottom: '16px' }}>📦</div>
                <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px' }}>No Orders Yet</h3>
                <p style={{ fontSize: '14px', color: 'var(--mid)' }}>Start shopping to see your orders here</p>
            </div>
        );
    }

    return (
        <div>
            <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '24px' }}>Your Orders</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {orders.map((order) => (
                    <div
                        key={order.id}
                        style={{
                            border: '1px solid var(--border)',
                            borderRadius: '8px',
                            overflow: 'hidden',
                        }}
                    >
                        {/* Order Header */}
                        <div
                            onClick={() => setExpandedOrder(expandedOrder === order.id ? null : order.id)}
                            style={{
                                padding: '16px',
                                background: 'var(--bg2)',
                                cursor: 'pointer',
                                display: 'grid',
                                gridTemplateColumns: '1fr auto auto auto',
                                gap: '16px',
                                alignItems: 'center',
                                transition: 'background 0.2s ease',
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.background = '#f5f5f5'}
                            onMouseLeave={(e) => e.currentTarget.style.background = 'var(--bg2)'}
                        >
                            <div>
                                <p style={{ fontSize: '12px', color: 'var(--light)', marginBottom: '4px' }}>Order ID</p>
                                <p style={{ fontSize: '14px', fontWeight: '600', color: 'var(--dark)' }}>{order.id}</p>
                            </div>
                            <div>
                                <p style={{ fontSize: '12px', color: 'var(--light)', marginBottom: '4px' }}>Date</p>
                                <p style={{ fontSize: '14px', fontWeight: '600', color: 'var(--dark)' }}>
                                    {new Date(order.date).toLocaleDateString()}
                                </p>
                            </div>
                            <div>
                                <p style={{ fontSize: '12px', color: 'var(--light)', marginBottom: '4px' }}>Status</p>
                                <div style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '4px',
                                    padding: '4px 12px',
                                    background: getStatusColor(order.status),
                                    color: 'white',
                                    borderRadius: '20px',
                                    fontSize: '12px',
                                    fontWeight: '600',
                                }}>
                                    {getStatusIcon(order.status)} {order.status}
                                </div>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <p style={{ fontSize: '12px', color: 'var(--light)', marginBottom: '4px' }}>Total</p>
                                <p style={{ fontSize: '16px', fontWeight: '700', color: 'var(--dark)' }}>₹{order.total}</p>
                            </div>
                        </div>

                        {/* Order Details (Expandable) */}
                        {expandedOrder === order.id && (
                            <div style={{ padding: '24px', borderTop: '1px solid var(--border)' }}>
                                <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) auto', gap: '24px', marginBottom: '24px' }}>
                                    <div>
                                        <h4 style={{ fontSize: '14px', fontWeight: '600', marginBottom: '12px' }}>Items</h4>
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                            {order.items?.map((item, idx) => (
                                                <div key={idx} style={{
                                                    display: 'flex',
                                                    gap: '12px',
                                                    padding: '12px',
                                                    background: 'var(--bg2)',
                                                    borderRadius: '6px',
                                                }}>
                                                    <img
                                                        src={item.image || '/images/placeholder.jpg'}
                                                        alt={item.name}
                                                        style={{
                                                            width: '60px',
                                                            height: '60px',
                                                            borderRadius: '4px',
                                                            objectFit: 'cover',
                                                        }}
                                                    />
                                                    <div style={{ flex: 1 }}>
                                                        <p style={{ fontSize: '13px', fontWeight: '600', marginBottom: '4px' }}>
                                                            {item.name} {item.size ? `(${item.size})` : ''}
                                                        </p>
                                                        <p style={{ fontSize: '12px', color: 'var(--light)' }}>
                                                            Qty: {item.qty} × ₹{item.price}
                                                        </p>
                                                    </div>
                                                    <div style={{ textAlign: 'right' }}>
                                                        <p style={{ fontSize: '13px', fontWeight: '600' }}>₹{(item.price * item.qty).toLocaleString()}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    
                                    <div style={{ minWidth: '200px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                        <div style={{
                                            padding: '12px',
                                            background: 'var(--bg2)',
                                            borderRadius: '6px',
                                        }}>
                                            <p style={{ fontSize: '12px', color: 'var(--light)', marginBottom: '4px' }}>Shipping Address</p>
                                            <p style={{ fontSize: '13px', fontWeight: '600', lineHeight: '1.4' }}>{order.shippingAddress}</p>
                                        </div>
                                        <div style={{
                                            padding: '12px',
                                            background: 'var(--bg2)',
                                            borderRadius: '6px',
                                        }}>
                                            <p style={{ fontSize: '12px', color: 'var(--light)', marginBottom: '4px' }}>Payment Method</p>
                                            <p style={{ fontSize: '13px', fontWeight: '600' }}>{order.paymentMethod || 'Prepaid'}</p>
                                        </div>
                                        {order.estimatedDelivery && (
                                            <div style={{
                                                padding: '12px',
                                                background: 'var(--bg2)',
                                                borderRadius: '6px',
                                            }}>
                                                <p style={{ fontSize: '12px', color: 'var(--light)', marginBottom: '4px' }}>Estimated Delivery</p>
                                                <p style={{ fontSize: '13px', fontWeight: '600' }}>
                                                    {new Date(order.estimatedDelivery).toLocaleDateString()}
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div style={{ display: 'flex', gap: '12px' }}>
                                    <button style={{
                                        padding: '10px 20px',
                                        background: 'var(--dark)',
                                        color: 'white',
                                        border: 'none',
                                        borderRadius: '4px',
                                        cursor: 'pointer',
                                        fontSize: '13px',
                                        fontWeight: '600',
                                    }}>
                                        View Full Details
                                    </button>
                                    
                                    {(order.status === 'Shipped' || order.status === 'Out for Delivery') && (
                                        <button style={{
                                            padding: '10px 20px',
                                            background: 'transparent',
                                            color: '#2563eb',
                                            border: '1px solid #2563eb',
                                            borderRadius: '4px',
                                            cursor: 'pointer',
                                            fontSize: '13px',
                                            fontWeight: '600',
                                        }} onClick={(e) => {
                                            e.stopPropagation();
                                            alert(`Tracking link sent for order ${order.id}. Redirecting to tracking...`);
                                        }}>
                                            Track Order
                                        </button>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default OrderHistory;
