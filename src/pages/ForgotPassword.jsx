import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { sendResetEmail } from '../services/passwordResetService';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [submittedEmail, setSubmittedEmail] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        if (!email) {
            setError('Please enter your email address');
            return;
        }

        setLoading(true);

        try {
            console.log('📧 Sending password reset email...');
            const result = await sendResetEmail(email);
            console.log('✅ Success:', result);
            
            setSuccess(result.message);
            setSubmittedEmail(email);
            setSubmitted(true);
            setEmail('');
            
            // DO NOT auto-redirect - let user verify email was sent
            // After email is VERIFIED as sent, user can manually return to login
        } catch (err) {
            console.error('❌ Error:', err);
            setError(err.message || 'Failed to send reset email. Please try again.');
            setSubmitted(false);
        } finally {
            setLoading(false);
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
                
                {success && (
                    <div style={{ background: '#f0fdf4', color: '#16a34a', padding: '12px', fontSize: '13px', marginBottom: '24px', border: '1px solid #dcfce7' }}>
                        ✅ {success}
                    </div>
                )}

                <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                    <h2 className="section-title" style={{ fontSize: '32px' }}>Reset Password</h2>
                    <p style={{ color: 'var(--mid)', fontSize: '13px', marginTop: '8px' }}>
                        {submitted 
                            ? 'Check your email for password reset instructions' 
                            : 'Enter your email and we\'ll send you a link to reset your password'}
                    </p>
                </div>

                {!submitted ? (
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

                        <button type="submit" className="btn-filled" disabled={loading} style={{ width: '100%', marginTop: '12px' }}>
                            {loading ? 'Sending...' : 'Send Reset Link'}
                        </button>
                    </form>
                ) : (
                    <div style={{ textAlign: 'center', padding: '24px 0' }}>
                        <p style={{ color: 'var(--mid)', fontSize: '13px', lineHeight: '1.6', marginBottom: '16px' }}>
                            ✅ Password reset link has been sent!
                        </p>
                        <p style={{ color: 'var(--light)', fontSize: '12px', marginBottom: '24px', lineHeight: '1.6' }}>
                            📧 Check your email at <strong>{submittedEmail}</strong> for the reset link.
                            <br />
                            💡 Don't forget to check your spam folder!
                            <br />
                            <span style={{ marginTop: '8px', display: 'block' }}>The link will expire in 1 hour.</span>
                        </p>
                        <button className="btn-filled" onClick={() => navigate('/login')} style={{ width: '100%', marginBottom: '12px' }}>
                            Back to Login
                        </button>
                        <button className="btn-outline" onClick={() => { setSubmitted(false); setEmail(''); setSuccess(''); setSubmittedEmail(''); }} style={{ width: '100%' }}>
                            Send Reset Link to Another Email
                        </button>
                    </div>
                )}

                <div style={{ marginTop: '24px', textAlign: 'center', paddingTop: '24px', borderTop: '1px solid var(--border)' }}>
                    <p style={{ color: 'var(--mid)', fontSize: '13px' }}>
                        Remember your password? <Link to="/login" style={{ color: 'var(--dark)', fontWeight: '500', textDecoration: 'underline' }}>Sign In</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default ForgotPassword;
