import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';
import '../styles/Profile.css';

import ProfileOverview from '../components/Profile/ProfileOverview';
import OrderHistory from '../components/Profile/OrderHistory';
import SavedAddresses from '../components/Profile/SavedAddresses';
import WishlistSection from '../components/Profile/WishlistSection';
import AccountSettings from '../components/Profile/AccountSettings';

const Profile = () => {
    const { user, logout, authUser } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [activeTab, setActiveTab] = useState(location.state?.tab || 'overview');
    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

    useEffect(() => {
        if (location.state?.tab) {
            setActiveTab(location.state.tab);
        }
    }, [location.state]);

    useEffect(() => {
        // Redirect to login if not authenticated
        if (!user) {
            navigate('/login');
            return;
        }

        // Handle window resize for responsive design
        const handleResize = () => {
            setIsMobile(window.innerWidth < 768);
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [user, navigate]);

    const handleLogout = async () => {
        try {
            await logout();
            navigate('/');
        } catch (error) {
            console.error('Logout failed:', error);
        }
    };

    if (!user) {
        return (
            <div className="section-wrap" style={{ textAlign: 'center', minHeight: '60vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <h2 className="section-title">Loading...</h2>
            </div>
        );
    }

    const tabs = [
        { id: 'overview', label: 'Profile Overview', icon: '👤' },
        { id: 'orders', label: 'Order History', icon: '📦' },
        { id: 'addresses', label: 'Addresses', icon: '📍' },
        { id: 'wishlist', label: 'Wishlist', icon: '❤️' },
        { id: 'settings', label: 'Settings', icon: '⚙️' },
    ];

    return (
        <div className="profile-container section-wrap" style={{ minHeight: '90vh', paddingTop: '40px', paddingBottom: '40px' }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
                <h1 className="section-title" style={{ marginBottom: 0 }}>My Profile</h1>
                <button 
                    onClick={handleLogout}
                    style={{
                        padding: '10px 20px',
                        background: '#dc2626',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '13px',
                        fontWeight: '500',
                        textDecoration: 'none'
                    }}
                    className="logout-btn"
                >
                    🚪 Logout
                </button>
            </div>

            {/* Main Content */}
            <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '200px 1fr', gap: '32px', alignItems: 'start' }}>
                
                {/* Sidebar/Tabs Navigation */}
                <nav className="profile-nav" style={{
                    display: 'flex',
                    flexDirection: isMobile ? 'row' : 'column',
                    gap: '4px',
                    flexWrap: isMobile ? 'wrap' : 'nowrap',
                    overflow: isMobile ? 'auto' : 'visible',
                }}>
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            style={{
                                padding: '12px 16px',
                                background: activeTab === tab.id ? 'var(--dark)' : 'transparent',
                                color: activeTab === tab.id ? 'white' : 'var(--mid)',
                                border: activeTab === tab.id ? 'none' : '1px solid var(--border)',
                                borderRadius: '4px',
                                cursor: 'pointer',
                                fontSize: '13px',
                                fontWeight: activeTab === tab.id ? '600' : '500',
                                transition: 'all 0.2s ease',
                                whiteSpace: 'nowrap',
                                textAlign: 'left',
                            }}
                            onMouseEnter={(e) => {
                                if (activeTab !== tab.id) {
                                    e.target.style.background = 'var(--bg2)';
                                }
                            }}
                            onMouseLeave={(e) => {
                                if (activeTab !== tab.id) {
                                    e.target.style.background = 'transparent';
                                }
                            }}
                        >
                            <span style={{ marginRight: '8px' }}>{tab.icon}</span>
                            {tab.label}
                        </button>
                    ))}
                </nav>

                {/* Content Area */}
                <div className="profile-content" style={{
                    background: 'var(--white)',
                    border: '1px solid var(--border)',
                    borderRadius: '8px',
                    padding: '32px',
                }}>
                    {activeTab === 'overview' && <ProfileOverview user={user} />}
                    {activeTab === 'orders' && <OrderHistory />}
                    {activeTab === 'addresses' && <SavedAddresses />}
                    {activeTab === 'wishlist' && <WishlistSection />}
                    {activeTab === 'settings' && <AccountSettings user={user} authUser={authUser} />}
                </div>
            </div>
        </div>
    );
};

export default Profile;
