import React from 'react';

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, info) {
        // In production you would send this to Sentry / monitoring
        if (process.env.NODE_ENV !== 'production') {
            console.error('ErrorBoundary caught:', error, info);
        }
    }

    handleReset = () => {
        this.setState({ hasError: false, error: null });
        window.location.href = '/';
    };

    render() {
        if (this.state.hasError) {
            return (
                <div style={{
                    minHeight: '80vh',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textAlign: 'center',
                    padding: '40px 24px',
                    fontFamily: 'var(--font-body, sans-serif)',
                    background: 'var(--bg2, #f9f9f9)',
                }}>
                    <div style={{ fontSize: '64px', marginBottom: '24px' }}>⚠️</div>
                    <h1 style={{ fontSize: '28px', fontWeight: '700', marginBottom: '12px', color: 'var(--dark, #1a1a1a)' }}>
                        Something went wrong
                    </h1>
                    <p style={{ fontSize: '15px', color: 'var(--mid, #666)', maxWidth: '420px', lineHeight: '1.6', marginBottom: '32px' }}>
                        An unexpected error occurred. Please try refreshing the page or go back to the homepage.
                    </p>
                    <button
                        onClick={this.handleReset}
                        style={{
                            padding: '12px 32px',
                            background: 'var(--dark, #1a1a1a)',
                            color: '#fff',
                            border: 'none',
                            borderRadius: '4px',
                            fontSize: '14px',
                            fontWeight: '600',
                            cursor: 'pointer',
                            letterSpacing: '0.5px',
                        }}
                    >
                        Back to Homepage
                    </button>
                </div>
            );
        }
        return this.props.children;
    }
}

export default ErrorBoundary;
