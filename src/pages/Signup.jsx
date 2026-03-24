import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Signup = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { signup, verifyOtp, resendOtp } = useAuth();
    const navigate = useNavigate();

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [showOtp, setShowOtp] = useState(false);
    const [otp, setOtp] = useState('');
    const [registeredEmail, setRegisteredEmail] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            // Validate password meets Firebase requirements (min 6 characters)
            if (password.length < 6) {
                setError('Password must be at least 6 characters long');
                setLoading(false);
                return;
            }
            // Store signup data for later verification
            sessionStorage.setItem(`signup_data_${email}`, JSON.stringify({ name, email, password }));
            
            const result = await signup(name, email, password);
            // Result should indicate OTP was sent
            if (result && result.step === 'otp_verification') {
                setRegisteredEmail(email);
                setShowOtp(true);
            }
        } catch (err) {
            setError(err.message || 'Failed to create account. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleVerify = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await verifyOtp(registeredEmail, otp);
            navigate('/');
        } catch (err) {
            setError(err.message || 'OTP verification failed.');
        } finally {
            setLoading(false);
        }
    };

    const handleResend = async () => {
        setError('');
        try {
            await resendOtp(registeredEmail);
        } catch (err) {
            setError(err.message || 'Failed to resend OTP.');
        }
    };

    return (
        <div className="section-wrap" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg2)' }}>
            <div style={{ background: 'var(--white)', padding: '48px', width: '100%', maxWidth: '420px', border: '1px solid var(--border)' }}>
                {error && (
                    <div style={{ background: '#fef2f2', color: '#dc2626', padding: '12px', fontSize: '13px', marginBottom: '24px', border: '1px solid #fee2e2' }}>
                        {error}
                    </div>
                )}
                <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                    <h2 className="section-title" style={{ fontSize: '32px' }}>Create Account</h2>
                    <p style={{ color: 'var(--mid)', fontSize: '13px', marginTop: '8px' }}>Join the community for exclusive deals</p>
                </div>

                {!showOtp && (
                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div>
                        <label style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: '500', display: 'block', marginBottom: '8px' }}>Full Name</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="John Doe"
                            required
                            style={{ width: '100%', padding: '12px 16px', border: '1px solid var(--border)', outline: 'none', fontFamily: 'var(--font-body)' }}
                        />
                    </div>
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
                        <label style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: '500', display: 'block', marginBottom: '8px' }}>Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            required
                            style={{ width: '100%', padding: '12px 16px', border: '1px solid var(--border)', outline: 'none', fontFamily: 'var(--font-body)' }}
                        />
                    </div>

                    <p style={{ fontSize: '11px', color: 'var(--light)', lineHeight: '1.5' }}>
                        By creating an account, you agree to our <a href="#" style={{ textDecoration: 'underline' }}>Terms of Service</a> and <a href="#" style={{ textDecoration: 'underline' }}>Privacy Policy</a>.
                    </p>

                    <button type="submit" className="btn-filled" disabled={loading} style={{ width: '100%', marginTop: '12px' }}>
                        {loading ? 'Creating Account...' : 'Create Account'}
                    </button>
                </form>
                    )}

                    {showOtp && (
                        <form onSubmit={handleVerify} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <div>
                                <label style={{ fontSize: '11px', display: 'block', marginBottom: '8px' }}>Enter OTP sent to {registeredEmail}</label>
                                <input
                                    type="text"
                                    value={otp}
                                    onChange={(e) => setOtp(e.target.value)}
                                    placeholder="123456"
                                    required
                                    style={{ width: '100%', padding: '12px 16px', border: '1px solid var(--border)', outline: 'none' }}
                                />
                            </div>
                            <div style={{ display: 'flex', gap: '8px' }}>
                                <button type="submit" className="btn-filled" disabled={loading} style={{ flex: 1 }}>
                                    {loading ? 'Verifying...' : 'Verify OTP'}
                                </button>
                                <button type="button" className="btn-outline" onClick={handleResend} style={{ flex: 1 }}>
                                    Resend
                                </button>
                            </div>
                        </form>
                    )}

                <div style={{ marginTop: '32px', textAlign: 'center', paddingTop: '24px', borderTop: '1px solid var(--border)' }}>
                    <p style={{ color: 'var(--mid)', fontSize: '13px' }}>
                        Already have an account? <Link to="/login" style={{ color: 'var(--dark)', fontWeight: '500', textDecoration: 'underline' }}>Sign In</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Signup;
