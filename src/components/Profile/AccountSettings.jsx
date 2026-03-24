import React, { useState } from 'react';
import { updateProfile, updateEmail, updatePassword } from 'firebase/auth';
import { auth } from '../../services/firebase';
import { updateUserProfile } from '../../services/userService';

const AccountSettings = ({ user, authUser }) => {
    const [formData, setFormData] = useState({
        displayName: user?.displayName || '',
        email: user?.email || '',
        phone: user?.phone || '',
    });

    const [passwordData, setPasswordData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
    });

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    const handleProfileChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handlePasswordChange = (e) => {
        const { name, value } = e.target;
        setPasswordData(prev => ({ ...prev, [name]: value }));
    };

    const handleSaveProfile = async (e) => {
        e.preventDefault();
        setMessage({ type: '', text: '' });
        setLoading(true);

        try {
            // Update Firebase Auth user profile
            if (authUser) {
                await updateProfile(authUser, {
                    displayName: formData.displayName,
                });

                // Update email if changed
                if (formData.email !== user?.email) {
                    await updateEmail(authUser, formData.email);
                }
            }

            // Update Firestore user profile
            if (user?.uid) {
                await updateUserProfile(user.uid, {
                    displayName: formData.displayName,
                    email: formData.email,
                    phone: formData.phone,
                });
            }

            setMessage({ type: 'success', text: '✅ Profile updated successfully!' });
        } catch (error) {
            console.error('Error updating profile:', error);
            setMessage({ type: 'error', text: `❌ Error: ${error.message}` });
        } finally {
            setLoading(false);
        }
    };

    const handleChangePassword = async (e) => {
        e.preventDefault();
        setMessage({ type: '', text: '' });

        if (passwordData.newPassword !== passwordData.confirmPassword) {
            setMessage({ type: 'error', text: '❌ Passwords do not match' });
            return;
        }

        if (passwordData.newPassword.length < 6) {
            setMessage({ type: 'error', text: '❌ Password must be at least 6 characters' });
            return;
        }

        setLoading(true);

        try {
            if (authUser) {
                // Update password in Firebase Auth
                await updatePassword(authUser, passwordData.newPassword);
                
                setMessage({ type: 'success', text: '✅ Password changed successfully!' });
                setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
            }
        } catch (error) {
            console.error('Error changing password:', error);
            if (error.code === 'auth/weak-password') {
                setMessage({ type: 'error', text: '❌ Password is too weak. Use a stronger password.' });
            } else if (error.code === 'auth/requires-recent-login') {
                setMessage({ type: 'error', text: '❌ Please logout and login again to change password.' });
            } else {
                setMessage({ type: 'error', text: `❌ Error: ${error.message}` });
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            {message.text && (
                <div style={{
                    padding: '12px 16px',
                    background: message.type === 'success' ? '#f0fdf4' : '#fef2f2',
                    color: message.type === 'success' ? '#16a34a' : '#dc2626',
                    borderRadius: '6px',
                    marginBottom: '24px',
                    border: `1px solid ${message.type === 'success' ? '#dcfce7' : '#fee2e2'}`,
                    fontSize: '13px',
                }}>
                    {message.text}
                </div>
            )}

            {/* Profile Settings */}
            <div style={{ marginBottom: '40px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '16px' }}>Personal Information</h3>
                <form onSubmit={handleSaveProfile}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px', marginBottom: '16px' }}>
                        {/* Name */}
                        <div>
                            <label style={{ fontSize: '12px', fontWeight: '600', display: 'block', marginBottom: '6px' }}>
                                Full Name
                            </label>
                            <input
                                type="text"
                                name="displayName"
                                value={formData.displayName}
                                onChange={handleProfileChange}
                                style={{
                                    width: '100%',
                                    padding: '10px 12px',
                                    border: '1px solid var(--border)',
                                    borderRadius: '4px',
                                    fontSize: '13px',
                                    fontFamily: 'var(--font-body)',
                                }}
                            />
                        </div>

                        {/* Email */}
                        <div>
                            <label style={{ fontSize: '12px', fontWeight: '600', display: 'block', marginBottom: '6px' }}>
                                Email Address
                            </label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleProfileChange}
                                style={{
                                    width: '100%',
                                    padding: '10px 12px',
                                    border: '1px solid var(--border)',
                                    borderRadius: '4px',
                                    fontSize: '13px',
                                    fontFamily: 'var(--font-body)',
                                }}
                            />
                        </div>

                        {/* Phone */}
                        <div>
                            <label style={{ fontSize: '12px', fontWeight: '600', display: 'block', marginBottom: '6px' }}>
                                Phone Number
                            </label>
                            <input
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleProfileChange}
                                placeholder="9876543210"
                                style={{
                                    width: '100%',
                                    padding: '10px 12px',
                                    border: '1px solid var(--border)',
                                    borderRadius: '4px',
                                    fontSize: '13px',
                                    fontFamily: 'var(--font-body)',
                                }}
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        style={{
                            padding: '10px 24px',
                            background: 'var(--dark)',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: loading ? 'not-allowed' : 'pointer',
                            fontSize: '13px',
                            fontWeight: '600',
                            opacity: loading ? 0.6 : 1,
                        }}
                    >
                        {loading ? 'Saving...' : '💾 Save Changes'}
                    </button>
                </form>
            </div>

            {/* Divider */}
            <div style={{ height: '1px', background: 'var(--border)', margin: '32px 0' }}></div>

            {/* Password Settings */}
            <div>
                <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '16px' }}>Change Password</h3>
                <form onSubmit={handleChangePassword}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px', marginBottom: '16px' }}>
                        {/* Current Password */}
                        <div>
                            <label style={{ fontSize: '12px', fontWeight: '600', display: 'block', marginBottom: '6px' }}>
                                New Password
                            </label>
                            <input
                                type="password"
                                name="newPassword"
                                value={passwordData.newPassword}
                                onChange={handlePasswordChange}
                                placeholder="••••••••"
                                style={{
                                    width: '100%',
                                    padding: '10px 12px',
                                    border: '1px solid var(--border)',
                                    borderRadius: '4px',
                                    fontSize: '13px',
                                    fontFamily: 'var(--font-body)',
                                }}
                            />
                            <p style={{ fontSize: '12px', color: 'var(--light)', marginTop: '6px' }}>
                                Minimum 6 characters
                            </p>
                        </div>

                        {/* Confirm Password */}
                        <div>
                            <label style={{ fontSize: '12px', fontWeight: '600', display: 'block', marginBottom: '6px' }}>
                                Confirm Password
                            </label>
                            <input
                                type="password"
                                name="confirmPassword"
                                value={passwordData.confirmPassword}
                                onChange={handlePasswordChange}
                                placeholder="••••••••"
                                style={{
                                    width: '100%',
                                    padding: '10px 12px',
                                    border: '1px solid var(--border)',
                                    borderRadius: '4px',
                                    fontSize: '13px',
                                    fontFamily: 'var(--font-body)',
                                }}
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        style={{
                            padding: '10px 24px',
                            background: '#dc2626',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: loading ? 'not-allowed' : 'pointer',
                            fontSize: '13px',
                            fontWeight: '600',
                            opacity: loading ? 0.6 : 1,
                        }}
                    >
                        {loading ? 'Updating...' : '🔐 Change Password'}
                    </button>
                </form>

                <p style={{ fontSize: '12px', color: 'var(--light)', marginTop: '16px' }}>
                    💡 Tip: Use a mix of uppercase, lowercase, numbers, and symbols for a stronger password.
                </p>
            </div>
        </div>
    );
};

export default AccountSettings;
