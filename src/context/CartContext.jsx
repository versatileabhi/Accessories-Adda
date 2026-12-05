import React, { createContext, useContext, useState, useEffect } from 'react';
import productsData from '../data/products';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);

    // Load cart and SYNC prices with master data
    useEffect(() => {
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
            const parsed = JSON.parse(savedCart);
            // Sync with latest prices from productsData
            const synced = parsed.map(item => {
                const latest = productsData.find(p => p.slug === item.slug);
                return latest ? { ...item, price: latest.price } : item;
            });
            setCartItems(synced);
        }
    }, []);

    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cartItems));
    }, [cartItems]);

    const addToCart = (product) => {
        setCartItems(prev => {
            const existing = prev.find(item => item.slug === product.slug);
            if (existing) {
                return prev.map(item => item.slug === product.slug ? { ...item, quantity: item.quantity + 1 } : item);
            }
            return [...prev, { ...product, quantity: 1 }];
        });
    };

    const removeFromCart = (slug) => {
        setCartItems(prev => prev.filter(item => item.slug !== slug));
    };

    const updateQuantity = (slug, quantity) => {
        if (quantity < 1) return;
        setCartItems(prev => prev.map(item => item.slug === slug ? { ...item, quantity } : item));
    };

    const clearCart = () => setCartItems([]);

    const cartTotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

    return (
        <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQuantity, clearCart, cartTotal }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);
