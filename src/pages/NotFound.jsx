import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
    return (
        <div style={{
            minHeight: '70vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            padding: '40px 20px',
        }}>
            <div style={{ fontSize: '80px', marginBottom: '16px' }}>🔍</div>
            <h1 style={{ fontSize: '48px', fontWeight: '700', color: 'var(--dark)', marginBottom: '8px' }}>404</h1>
            <h2 style={{ fontSize: '22px', fontWeight: '500', color: 'var(--mid)', marginBottom: '24px' }}>Page Not Found</h2>
            <p style={{ fontSize: '14px', color: 'var(--light)', maxWidth: '400px', marginBottom: '32px', lineHeight: '1.6' }}>
                The page you're looking for doesn't exist or has been moved. Let's get you back on track.
            </p>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
                <Link to="/" className="btn-filled" style={{ textDecoration: 'none' }}>Go to Homepage</Link>
                <Link to="/shop" style={{
                    padding: '10px 24px',
                    border: '1px solid var(--border)',
                    textDecoration: 'none',
                    color: 'var(--dark)',
                    fontSize: '14px',
                }}>Browse Products</Link>
            </div>
        </div>
    );
};

export default NotFound;
