import React, { createContext, useContext, useState, useEffect } from 'react';

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
    const [wishlistItems, setWishlistItems] = useState([]);

    useEffect(() => {
        const savedWishlist = localStorage.getItem('wishlist');
        if (savedWishlist) {
            setWishlistItems(JSON.parse(savedWishlist));
        }
    }, []);

    useEffect(() => {
        localStorage.setItem('wishlist', JSON.stringify(wishlistItems));
    }, [wishlistItems]);

    const addToWishlist = (product) => {
        setWishlistItems(prev => {
            const exists = prev.find(item => item.slug === product.slug);
            if (exists) return prev;
            return [...prev, product];
        });
    };

    const removeFromWishlist = (slug) => {
        setWishlistItems(prev => prev.filter(item => item.slug !== slug));
    };

    const toggleWishlist = (product) => {
        setWishlistItems(prev => {
            const exists = prev.find(item => item.slug === product.slug);
            if (exists) {
                return prev.filter(item => item.slug !== product.slug);
            }
            return [...prev, product];
        });
    };

    const isInWishlist = (slug) => wishlistItems.some(item => item.slug === slug);

    return (
        <WishlistContext.Provider value={{ wishlistItems, addToWishlist, removeFromWishlist, toggleWishlist, isInWishlist }}>
            {children}
        </WishlistContext.Provider>
    );
};

export const useWishlist = () => useContext(WishlistContext);
