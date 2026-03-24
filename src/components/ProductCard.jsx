import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();
    const { toggleWishlist, isInWishlist } = useWishlist();

    const getCategoryTheme = (category) => {
        switch (category) {
            case 'Audio': return { emoji: '🎧', bg: 'linear-gradient(145deg,#EDE5D8,#D8CDBC)', unsplash: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format' };
            case 'Photography': return { emoji: '📸', bg: 'linear-gradient(145deg,#D8E5D8,#C4D4C4)', unsplash: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800&auto=format' };
            case 'Chargers': return { emoji: '⚡', bg: 'linear-gradient(145deg,#E5DED8,#CCC3B8)', unsplash: 'https://images.unsplash.com/photo-1619131435213-9134a622a550?w=800&auto=format' };
            case 'Cases & Covers': return { emoji: '📱', bg: 'linear-gradient(145deg,#E0E8E8,#C8D8D8)', unsplash: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800&auto=format' };
            case 'Power Bank': return { emoji: '🔋', bg: 'linear-gradient(145deg,#E8E0D5,#D4C8B8)', unsplash: 'https://images.unsplash.com/photo-1616423641324-54180632490b?w=800&auto=format' };
            default: return { emoji: '✨', bg: 'linear-gradient(145deg,#E8E4D8,#D8D0C0)', unsplash: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format' };
        }
    };

    const theme = getCategoryTheme(product.category);
    const inWishlist = isInWishlist(product.slug);
    const discount = product.originalPrice ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;

    return (
        <div className={`p-card`}>
            <Link to={`/product/${product.slug}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                <div className="p-card-img" style={{ height: '260px', background: theme.bg, position: 'relative', overflow: 'hidden' }}>
                    <img
                        src={product.images && product.images[0] ? product.images[0] : theme.unsplash}
                        alt={`${product.brand} ${product.name}`}
                        loading="lazy"
                        style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: '1', zIndex: 2, position: 'relative' }}
                    />
                    <div className="p-card-img-inner" style={{ fontSize: '64px', position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', opacity: '0.2', zIndex: 1 }}>
                        {theme.emoji}
                    </div>
                    {discount > 0 && <span className="p-card-badge badge-sale">-{discount}%</span>}
                    <div
                        className={`p-card-wish ${inWishlist ? 'active' : ''}`}
                        onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleWishlist(product); }}
                        style={{ color: inWishlist ? 'var(--accent)' : 'inherit' }}
                    >
                        {inWishlist ? '♥' : '♡'}
                    </div>
                    <div className="p-card-hover" onClick={(e) => { e.preventDefault(); addToCart(product); }}>+ Quick Add</div>
                </div>
            </Link>
            <div className="p-card-body">
                <div className="p-card-brand">{product.brand}</div>
                <div className="p-card-name">{product.name}</div>
                <div className="p-card-price-row">
                    <div>
                        <span className="p-price">₹{product.price.toLocaleString()}</span>
                        {product.originalPrice && <span className="p-old">₹{product.originalPrice.toLocaleString()}</span>}
                    </div>
                    <div className="p-stars">
                        {'★'.repeat(Math.round(product.ratings))}
                        {'☆'.repeat(5 - Math.round(product.ratings))}
                        <span style={{ fontSize: '11px', color: 'var(--mid)', marginLeft: '4px' }}>({(product.numReviews / 1000).toFixed(1)}k)</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
