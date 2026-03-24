import products from '../data/products';

/**
 * Get all products
 */
export const getAllProducts = () => {
  return products.filter(p => p.isActive);
};

/**
 * Get all active brands in alphabetical order
 */
export const getAllBrands = () => {
  const brandsSet = new Set(
    products
      .filter(p => p.isActive && p.brand)
      .map(p => p.brand)
  );
  return Array.from(brandsSet).sort();
};

/**
 * Get all categories
 */
export const getAllCategories = () => {
  const categoriesSet = new Set(
    products
      .filter(p => p.isActive)
      .map(p => p.category)
  );
  return Array.from(categoriesSet).sort();
};

/**
 * Get products by category
 */
export const getProductsByCategory = (category, limit = null) => {
  let result = products.filter(
    p => p.isActive && p.category === category && p.stock > 0
  );
  return limit ? result.slice(0, limit) : result;
};

/**
 * Get products by brand
 */
export const getProductsByBrand = (brand, limit = null) => {
  let result = products.filter(
    p => p.isActive && p.brand === brand && p.stock > 0
  );
  return limit ? result.slice(0, limit) : result;
};

/**
 * Get featured/trending products (high ratings and in stock)
 */
export const getFeaturedProducts = (limit = 6) => {
  return products
    .filter(p => p.isActive && p.stock > 0)
    .sort((a, b) => {
      // Sort by ratings descending, then by number of reviews
      if (b.ratings !== a.ratings) {
        return b.ratings - a.ratings;
      }
      return b.numReviews - a.numReviews;
    })
    .slice(0, limit);
};

/**
 * Get new products (by creation date)
 */
export const getNewProducts = (limit = 6) => {
  return products
    .filter(p => p.isActive && p.stock > 0)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, limit);
};

/**
 * Get trending products (by number of reviews)
 */
export const getTrendingProducts = (limit = 6) => {
  return products
    .filter(p => p.isActive && p.stock > 0)
    .sort((a, b) => b.numReviews - a.numReviews)
    .slice(0, limit);
};

/**
 * Get products by multiple categories
 */
export const getProductsByCategories = (categories, limit = null) => {
  let result = products.filter(
    p => p.isActive && categories.includes(p.category) && p.stock > 0
  );
  return limit ? result.slice(0, limit) : result;
};

/**
 * Get product by slug
 */
export const getProductBySlug = (slug) => {
  return products.find(p => p.slug === slug && p.isActive);
};

/**
 * Search products by keyword
 */
export const searchProducts = (keyword) => {
  const lowerKeyword = keyword.toLowerCase();
  return products.filter(p =>
    p.isActive &&
    p.stock > 0 &&
    (p.name.toLowerCase().includes(lowerKeyword) ||
      p.brand.toLowerCase().includes(lowerKeyword) ||
      p.category.toLowerCase().includes(lowerKeyword) ||
      p.description.toLowerCase().includes(lowerKeyword))
  );
};

/**
 * Get brand information with product count
 */
export const getBrandWithProductCount = (brand) => {
  const brandProducts = products.filter(
    p => p.isActive && p.brand === brand && p.stock > 0
  );
  return {
    name: brand,
    productCount: brandProducts.length,
    averageRating: brandProducts.length > 0
      ? (brandProducts.reduce((sum, p) => sum + p.ratings, 0) / brandProducts.length).toFixed(1)
      : 0,
  };
};

/**
 * Get all brands with product counts
 */
export const getBrandsWithCounts = () => {
  return getAllBrands().map(brand => getBrandWithProductCount(brand));
};

/**
 * Get products in price range
 */
export const getProductsByPriceRange = (minPrice, maxPrice, limit = null) => {
  let result = products.filter(
    p => p.isActive && p.stock > 0 && p.price >= minPrice && p.price <= maxPrice
  );
  return limit ? result.slice(0, limit) : result;
};

/**
 * Get on-sale products (where originalPrice > price)
 */
export const getOnSaleProducts = (limit = null) => {
  let result = products.filter(
    p => p.isActive && p.stock > 0 && p.originalPrice > p.price
  );
  // Sort by discount percentage (highest first)
  result.sort((a, b) => {
    const discountA = ((a.originalPrice - a.price) / a.originalPrice) * 100;
    const discountB = ((b.originalPrice - b.price) / b.originalPrice) * 100;
    return discountB - discountA;
  });
  return limit ? result.slice(0, limit) : result;
};

/**
 * Get highest-rated products
 */
export const getTopRatedProducts = (limit = 6) => {
  return products
    .filter(p => p.isActive && p.stock > 0 && p.ratings >= 4)
    .sort((a, b) => b.ratings - a.ratings)
    .slice(0, limit);
};
