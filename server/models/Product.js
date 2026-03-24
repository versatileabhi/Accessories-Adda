import mongoose from 'mongoose';

const productSchema = mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
    name: { type: String, required: true },
    images: [{ type: String, required: true }],
    brand: { type: String, required: true },
    category: { type: String, required: true },
    subCategory: { type: String },
    description: { type: String, required: true },
    ratings: { type: Number, required: true, default: 0 },
    numReviews: { type: Number, required: true, default: 0 },
    price: { type: Number, required: true, default: 0 },
    originalPrice: { type: Number },
    stock: { type: Number, required: true, default: 0 },
    slug: { type: String, required: true, unique: true }
}, {
    timestamps: true
});

const Product = mongoose.model('Product', productSchema);
export default Product;
