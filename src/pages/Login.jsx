import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const generateCaptchaCode = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = '';
    for (let i = 0; i < 6; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
};

const CaptchaBox = ({ code, onRefresh }) => {
    const dots = Array.from({ length: 150 }).map((_, i) => ({
        cx: Math.random() * 160,
        cy: Math.random() * 50,
        r: Math.random() * 1.5,
    }));
    const lines = Array.from({ length: 8 }).map((_, i) => ({
        x1: Math.random() * 160,
        y1: Math.random() * 50,
        x2: Math.random() * 160,
        y2: Math.random() * 50,
    }));

    return (
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
            <div style={{ 
                position: 'relative', 
                width: '180px', 
                height: '48px', 
                background: '#f8fafc',
                border: '1px solid var(--border)', 
                borderRadius: '4px',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                userSelect: 'none'
            }}>
                <svg width="100%" height="100%" style={{ position: 'absolute', top: 0, left: 0, opacity: 0.15 }}>
                    {dots.map((dot, i) => <circle key={`d${i}`} cx={dot.cx} cy={dot.cy} r={dot.r} fill="#334155" />)}
                    {lines.map((line, i) => <line key={`l${i}`} x1={line.x1} y1={line.y1} x2={line.x2} y2={line.y2} stroke="#334155" strokeWidth="1" />)}
                    <line x1="10" y1="24" x2="170" y2="24" stroke="#475569" strokeWidth="1.5" />
                </svg>

                <div style={{ display: 'flex', gap: '6px', zIndex: 1, position: 'relative' }}>
                    {code.split('').map((char, i) => {
                        const tilt = Math.random() * 40 - 20;
                        const scale = 0.9 + Math.random() * 0.3;
                        return (
                            <span key={i} style={{ 
                                display: 'inline-block', 
                                transform: `rotate(${tilt}deg) scale(${scale})`,
                                fontSize: '24px',
                                fontWeight: 'bold',
                                fontFamily: '"Courier New", Courier, monospace',
                                color: '#1e293b'
                            }}>
                                {char}
                            </span>
                        );
                    })}
                </div>
            </div>

            <button 
                type="button" 
                onClick={onRefresh}
                style={{
                    background: 'none',
                    border: '1px solid var(--border)',
                    borderRadius: '4px',
                    width: '36px',
                    height: '36px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    color: 'var(--mid)',
                    fontSize: '16px'
                }}
                title="Refresh CAPTCHA"
            >
                🔄
            </button>
        </div>
    );
};

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const [captchaCode, setCaptchaCode] = useState('');
    const [captchaInput, setCaptchaInput] = useState('');
    const [captchaError, setCaptchaError] = useState('');

    useEffect(() => {
        setCaptchaCode(generateCaptchaCode());
    }, []);

    const handleRefreshCaptcha = () => {
        setCaptchaCode(generateCaptchaCode());
        setCaptchaInput('');
        setCaptchaError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setCaptchaError('');

        if (captchaInput.trim().toUpperCase() !== captchaCode.toUpperCase()) {
            setCaptchaError('Incorrect CAPTCHA. Please try again.');
            handleRefreshCaptcha();
            return;
        }

        setLoading(true);
        try {
            await login(email, password);
            navigate('/');
        } catch (err) {
            setError(err.message || 'Failed to login. Please check your credentials.');
            handleRefreshCaptcha();
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="section-wrap" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg2)' }}>
            <div style={{ background: 'var(--white)', padding: '48px', width: '100%', maxWidth: '420px', border: '1px solid var(--border)' }}>
                {error && (
                    <div style={{ background: '#fef2f2', color: '#dc2626', padding: '12px', fontSize: '13px', marginBottom: '24px', border: '1px solid #fee2e2', borderRadius: '4px' }}>
                        {error}
                    </div>
                )}
                <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                    <h2 className="section-title" style={{ fontSize: '32px' }}>Welcome Back</h2>
                    <p style={{ color: 'var(--mid)', fontSize: '13px', marginTop: '8px' }}>Login to your Accessories Adda account</p>
                </div>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div>
                        <label style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: '500', display: 'block', marginBottom: '8px' }}>Email Address</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="name@example.com"
                            required
                            style={{ width: '100%', padding: '12px 16px', border: '1px solid var(--border)', outline: 'none', fontFamily: 'var(--font-body)' }}
                        />
                    </div>
                    <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                            <label style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: '500' }}>Password</label>
                            <Link to="/forgot-password" style={{ fontSize: '11px', color: 'var(--accent)', textDecoration: 'none' }}>Forgot?</Link>
                        </div>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            required
                            style={{ width: '100%', padding: '12px 16px', border: '1px solid var(--border)', outline: 'none', fontFamily: 'var(--font-body)' }}
                        />
                    </div>

                    <div style={{ marginTop: '4px' }}>
                        <CaptchaBox code={captchaCode} onRefresh={handleRefreshCaptcha} />
                        <input
                            type="text"
                            value={captchaInput}
                            onChange={(e) => setCaptchaInput(e.target.value)}
                            placeholder="Enter the code above"
                            required
                            maxLength={6}
                            style={{ 
                                width: '100%', 
                                padding: '12px 16px', 
                                border: captchaError ? '1px solid #dc2626' : '1px solid var(--border)', 
                                outline: 'none', 
                                fontFamily: 'var(--font-body)' 
                            }}
                        />
                        {captchaError && (
                            <div style={{ color: '#dc2626', fontSize: '12px', marginTop: '6px' }}>
                                {captchaError}
                            </div>
                        )}
                    </div>

                    <button type="submit" className="btn-filled" disabled={loading || !captchaInput.trim()} style={{ width: '100%', marginTop: '12px' }}>
                        {loading ? 'Signing In...' : 'Sign In'}
                    </button>
                </form>

                <div style={{ marginTop: '32px', textAlign: 'center', paddingTop: '24px', borderTop: '1px solid var(--border)' }}>
                    <p style={{ color: 'var(--mid)', fontSize: '13px' }}>
                        Don't have an account? <Link to="/signup" style={{ color: 'var(--dark)', fontWeight: '500', textDecoration: 'underline' }}>Create account</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;
