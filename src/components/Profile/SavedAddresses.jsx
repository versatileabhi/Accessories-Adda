import React, { useState } from 'react';

const SavedAddresses = () => {
    const [addresses, setAddresses] = useState([
        {
            id: '1',
            label: 'Home',
            street: '123 Main St',
            city: 'Mumbai',
            state: 'Maharashtra',
            pincode: '400001',
            phone: '9876543210',
            isDefault: true,
        },
        {
            id: '2',
            label: 'Work',
            street: '456 Business Park',
            city: 'Bangalore',
            state: 'Karnataka',
            pincode: '560001',
            phone: '9876543211',
            isDefault: false,
        },
    ]);

    const [showAddForm, setShowAddForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({
        label: '',
        street: '',
        city: '',
        state: '',
        pincode: '',
        phone: '',
    });

    const handleAddClick = () => {
        setFormData({ label: '', street: '', city: '', state: '', pincode: '', phone: '' });
        setEditingId(null);
        setShowAddForm(true);
    };

    const handleEditClick = (address) => {
        setFormData(address);
        setEditingId(address.id);
        setShowAddForm(true);
    };

    const handleSave = () => {
        if (!formData.label || !formData.street || !formData.city || !formData.state || !formData.pincode || !formData.phone) {
            alert('Please fill all fields');
            return;
        }

        if (editingId) {
            setAddresses(addresses.map(addr => addr.id === editingId ? { ...formData, id: editingId } : addr));
        } else {
            setAddresses([...addresses, { ...formData, id: Date.now().toString(), isDefault: addresses.length === 0 }]);
        }

        setShowAddForm(false);
        setFormData({ label: '', street: '', city: '', state: '', pincode: '', phone: '' });
    };

    const handleDelete = (id) => {
        if (addresses.length === 1) {
            alert('You must have at least one address');
            return;
        }
        setAddresses(addresses.filter(addr => addr.id !== id));
    };

    const handleSetDefault = (id) => {
        setAddresses(addresses.map(addr => ({
            ...addr,
            isDefault: addr.id === id,
        })));
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: '600' }}>Saved Addresses</h3>
                <button
                    onClick={handleAddClick}
                    style={{
                        padding: '10px 20px',
                        background: 'var(--dark)',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '13px',
                        fontWeight: '600',
                    }}
                >
                    ➕ Add Address
                </button>
            </div>

            {/* Add/Edit Form */}
            {showAddForm && (
                <div style={{
                    padding: '24px',
                    background: 'var(--bg2)',
                    borderRadius: '8px',
                    marginBottom: '24px',
                    border: '1px solid var(--border)',
                }}>
                    <h4 style={{ fontSize: '14px', fontWeight: '600', marginBottom: '16px' }}>
                        {editingId ? 'Edit Address' : 'Add New Address'}
                    </h4>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '16px' }}>
                        {/* Label */}
                        <div>
                            <label style={{ fontSize: '12px', fontWeight: '600', display: 'block', marginBottom: '6px' }}>
                                Address Label (e.g., Home, Work)
                            </label>
                            <input
                                type="text"
                                value={formData.label}
                                onChange={(e) => setFormData({ ...formData, label: e.target.value })}
                                placeholder="Home"
                                style={{
                                    width: '100%',
                                    padding: '10px',
                                    border: '1px solid var(--border)',
                                    borderRadius: '4px',
                                    fontSize: '13px',
                                }}
                            />
                        </div>

                        {/* Street */}
                        <div style={{ gridColumn: '1 / -1' }}>
                            <label style={{ fontSize: '12px', fontWeight: '600', display: 'block', marginBottom: '6px' }}>
                                Street Address
                            </label>
                            <input
                                type="text"
                                value={formData.street}
                                onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                                placeholder="123 Main Street"
                                style={{
                                    width: '100%',
                                    padding: '10px',
                                    border: '1px solid var(--border)',
                                    borderRadius: '4px',
                                    fontSize: '13px',
                                }}
                            />
                        </div>

                        {/* City */}
                        <div>
                            <label style={{ fontSize: '12px', fontWeight: '600', display: 'block', marginBottom: '6px' }}>
                                City
                            </label>
                            <input
                                type="text"
                                value={formData.city}
                                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                                placeholder="Mumbai"
                                style={{
                                    width: '100%',
                                    padding: '10px',
                                    border: '1px solid var(--border)',
                                    borderRadius: '4px',
                                    fontSize: '13px',
                                }}
                            />
                        </div>

                        {/* State */}
                        <div>
                            <label style={{ fontSize: '12px', fontWeight: '600', display: 'block', marginBottom: '6px' }}>
                                State
                            </label>
                            <input
                                type="text"
                                value={formData.state}
                                onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                                placeholder="Maharashtra"
                                style={{
                                    width: '100%',
                                    padding: '10px',
                                    border: '1px solid var(--border)',
                                    borderRadius: '4px',
                                    fontSize: '13px',
                                }}
                            />
                        </div>

                        {/* Pincode */}
                        <div>
                            <label style={{ fontSize: '12px', fontWeight: '600', display: 'block', marginBottom: '6px' }}>
                                Pincode
                            </label>
                            <input
                                type="text"
                                value={formData.pincode}
                                onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                                placeholder="400001"
                                style={{
                                    width: '100%',
                                    padding: '10px',
                                    border: '1px solid var(--border)',
                                    borderRadius: '4px',
                                    fontSize: '13px',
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
                                value={formData.phone}
                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                placeholder="9876543210"
                                style={{
                                    width: '100%',
                                    padding: '10px',
                                    border: '1px solid var(--border)',
                                    borderRadius: '4px',
                                    fontSize: '13px',
                                }}
                            />
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: '12px' }}>
                        <button
                            onClick={handleSave}
                            style={{
                                padding: '10px 20px',
                                background: 'var(--dark)',
                                color: 'white',
                                border: 'none',
                                borderRadius: '4px',
                                cursor: 'pointer',
                                fontSize: '13px',
                                fontWeight: '600',
                            }}
                        >
                            Save Address
                        </button>
                        <button
                            onClick={() => setShowAddForm(false)}
                            style={{
                                padding: '10px 20px',
                                background: 'var(--border)',
                                color: 'var(--dark)',
                                border: 'none',
                                borderRadius: '4px',
                                cursor: 'pointer',
                                fontSize: '13px',
                                fontWeight: '600',
                            }}
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            )}

            {/* Address List */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' }}>
                {addresses.map((address) => (
                    <div
                        key={address.id}
                        style={{
                            padding: '16px',
                            border: '2px solid ' + (address.isDefault ? 'var(--dark)' : 'var(--border)'),
                            borderRadius: '8px',
                            background: address.isDefault ? 'var(--bg2)' : 'var(--white)',
                            position: 'relative',
                        }}
                    >
                        {address.isDefault && (
                            <div style={{
                                position: 'absolute',
                                top: '-8px',
                                right: '16px',
                                background: 'var(--dark)',
                                color: 'white',
                                padding: '4px 12px',
                                borderRadius: '20px',
                                fontSize: '11px',
                                fontWeight: '600',
                            }}>
                                ✓ Default
                            </div>
                        )}

                        <h4 style={{ fontSize: '14px', fontWeight: '600', marginBottom: '12px', marginTop: '8px' }}>
                            {address.label}
                        </h4>

                        <div style={{ fontSize: '12px', color: 'var(--mid)', marginBottom: '12px', lineHeight: '1.6' }}>
                            <p>{address.street}</p>
                            <p>{address.city}, {address.state} {address.pincode}</p>
                            <p>📱 {address.phone}</p>
                        </div>

                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                            <button
                                onClick={() => handleEditClick(address)}
                                style={{
                                    padding: '6px 12px',
                                    background: 'var(--dark)',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '4px',
                                    cursor: 'pointer',
                                    fontSize: '12px',
                                }}
                            >
                                ✏️ Edit
                            </button>
                            {!address.isDefault && (
                                <button
                                    onClick={() => handleSetDefault(address.id)}
                                    style={{
                                        padding: '6px 12px',
                                        background: 'var(--border)',
                                        color: 'var(--dark)',
                                        border: 'none',
                                        borderRadius: '4px',
                                        cursor: 'pointer',
                                        fontSize: '12px',
                                    }}
                                >
                                    Set Default
                                </button>
                            )}
                            <button
                                onClick={() => handleDelete(address.id)}
                                style={{
                                    padding: '6px 12px',
                                    background: '#fee2e2',
                                    color: '#dc2626',
                                    border: 'none',
                                    borderRadius: '4px',
                                    cursor: 'pointer',
                                    fontSize: '12px',
                                }}
                            >
                                🗑️ Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SavedAddresses;
