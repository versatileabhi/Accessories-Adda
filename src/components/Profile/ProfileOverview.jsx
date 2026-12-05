import React, { useState, useRef } from 'react';
import { updateProfile } from 'firebase/auth';
import { auth, storage } from '../../services/firebase';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { updateUserProfile } from '../../services/userService';
import { useAuth } from '../../context/AuthContext';

const ProfileOverview = ({ user }) => {
    const { updateUserData } = useAuth();
    const [photoUrl, setPhotoUrl] = useState(user?.photoURL || '/images/default-profile.png');
    const [uploading, setUploading] = useState(false);
    const fileInputRef = useRef(null);

    const handlePhotoUpload = async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setUploading(true);

        try {
            // Create a preview URL
            const previewUrl = URL.createObjectURL(file);
            setPhotoUrl(previewUrl);

            // Upload to Firebase Storage (explicit contentType helps Storage rules accept the upload)
            const storageRef = ref(storage, `profile_pictures/${user.uid}/${Date.now()}_${file.name}`);
            const contentType = file.type && file.type.startsWith('image/') ? file.type : 'image/jpeg';
            await uploadBytes(storageRef, file, { contentType });
            const downloadUrl = await getDownloadURL(storageRef);

            // Update user profile in Firestore
            await updateUserProfile(user.uid, { photoURL: downloadUrl });

            // Update AuthContext globally
            if (updateUserData) {
                updateUserData({ photoURL: downloadUrl });
            }

            // Update Firebase auth user profile
            if (auth.currentUser) {
                await updateProfile(auth.currentUser, {
                    photoURL: downloadUrl
                });
            }
        } catch (error) {
            console.error('Error uploading photo:', error);
            alert('Failed to upload photo');
        } finally {
            setUploading(false);
        }
    };

    const stats = [
        {
            label: 'Total Orders',
            value: '5',
            icon: '📦',
        },
        {
            label: 'Saved Addresses',
            value: '2',
            icon: '📍',
        },
        {
            label: 'Wishlist Items',
            value: '8',
            icon: '❤️',
        },
    ];

    return (
        <div>
            {/* Profile Header */}
            <div style={{ display: 'flex', gap: '24px', marginBottom: '40px', alignItems: 'flex-start' }}>
                {/* Profile Photo */}
                <div style={{ position: 'relative', flexShrink: 0 }}>
                    <img
                        src={photoUrl}
                        alt="Profile"
                        style={{
                            width: '120px',
                            height: '120px',
                            borderRadius: '50%',
                            objectFit: 'cover',
                            border: '3px solid var(--border)',
                        }}
                    />
                    <label
                        htmlFor="photo-upload"
                        style={{
                            position: 'absolute',
                            bottom: '0',
                            right: '0',
                            background: 'var(--dark)',
                            color: 'white',
                            width: '36px',
                            height: '36px',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                            border: '2px solid white',
                            fontSize: '16px',
                        }}
                        title="Change profile photo"
                    >
                        📷
                    </label>
                    <input
                        ref={fileInputRef}
                        id="photo-upload"
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoUpload}
                        disabled={uploading}
                        style={{ display: 'none' }}
                    />
                </div>

                {/* User Info */}
                <div style={{ flex: 1 }}>
                    <h2 style={{ fontSize: '24px', fontWeight: '600', color: 'var(--dark)', marginBottom: '4px' }}>
                        {user?.displayName || 'User'}
                    </h2>
                    <p style={{ fontSize: '14px', color: 'var(--mid)', marginBottom: '4px' }}>✉️ {user?.email}</p>
                    <p style={{ fontSize: '13px', color: 'var(--light)', marginBottom: '16px' }}>
                        {user?.isVerified ? '✅ Verified Account' : '⏳ Verify your email'}
                    </p>
                    <button
                        onClick={() => fileInputRef.current?.click()}
                        disabled={uploading}
                        style={{
                            padding: '8px 16px',
                            background: 'var(--dark)',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: uploading ? 'not-allowed' : 'pointer',
                            fontSize: '12px',
                            opacity: uploading ? 0.6 : 1,
                        }}
                    >
                        {uploading ? 'Uploading...' : 'Change Photo'}
                    </button>
                </div>
            </div>

            {/* Stats */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                gap: '16px',
                padding: '24px',
                background: 'var(--bg2)',
                borderRadius: '8px',
            }}>
                {stats.map((stat, index) => (
                    <div key={index} style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: '32px', marginBottom: '8px' }}>{stat.icon}</div>
                        <div style={{ fontSize: '24px', fontWeight: '600', color: 'var(--dark)', marginBottom: '4px' }}>
                            {stat.value}
                        </div>
                        <div style={{ fontSize: '12px', color: 'var(--mid)' }}>{stat.label}</div>
                    </div>
                ))}
            </div>

            {/* Quick Info */}
            <div style={{ marginTop: '32px' }}>
                <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '16px' }}>Account Information</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
                    <div style={{
                        padding: '16px',
                        background: 'var(--bg2)',
                        borderRadius: '6px',
                        borderLeft: '4px solid var(--dark)',
                    }}>
                        <p style={{ fontSize: '12px', color: 'var(--light)', marginBottom: '4px' }}>Account Type</p>
                        <p style={{ fontSize: '14px', fontWeight: '600', color: 'var(--dark)' }}>
                            {user?.isAdmin ? 'Admin' : 'Customer'}
                        </p>
                    </div>
                    <div style={{
                        padding: '16px',
                        background: 'var(--bg2)',
                        borderRadius: '6px',
                        borderLeft: '4px solid var(--accent)',
                    }}>
                        <p style={{ fontSize: '12px', color: 'var(--light)', marginBottom: '4px' }}>Member Since</p>
                        <p style={{ fontSize: '14px', fontWeight: '600', color: 'var(--dark)' }}>
                            {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfileOverview;
