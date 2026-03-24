import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
    return (
        <div style={{
            minHeight: '80vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            padding: '40px 24px',
            background: 'var(--bg2)',
            fontFamily: 'var(--font-body)',
        }}>
            <div style={{ fontSize: '80px', marginBottom: '8px', lineHeight: 1 }}>404</div>
            <h1 style={{
                fontSize: '28px',
                fontWeight: '700',
                color: 'var(--dark)',
                marginBottom: '12px',
                marginTop: '8px',
            }}>
                Page Not Found
            </h1>
            <p style={{
                fontSize: '15px',
                color: 'var(--mid)',
                maxWidth: '400px',
                lineHeight: '1.6',
                marginBottom: '36px',
            }}>
                The page you're looking for doesn't exist or may have been moved.
            </p>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
                <Link
                    to="/"
                    style={{
                        padding: '12px 28px',
                        background: 'var(--dark)',
                        color: '#fff',
                        textDecoration: 'none',
                        borderRadius: '4px',
                        fontSize: '14px',
                        fontWeight: '600',
                        letterSpacing: '0.5px',
                    }}
                >
                    Go Home
                </Link>
                <Link
                    to="/shop"
                    style={{
                        padding: '12px 28px',
                        background: 'transparent',
                        color: 'var(--dark)',
                        border: '1px solid var(--border)',
                        textDecoration: 'none',
                        borderRadius: '4px',
                        fontSize: '14px',
                        fontWeight: '600',
                        letterSpacing: '0.5px',
                    }}
                >
                    Browse Shop
                </Link>
            </div>
        </div>
    );
};

export default NotFound;
