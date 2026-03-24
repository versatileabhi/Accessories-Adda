import React, { useState } from 'react';
import { blogs, getAllCategories } from '../data/blogs';
import BlogCard from '../components/BlogCard';
import '../styles/Blog.css';

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const categories = ['All', ...getAllCategories()];

  const filteredBlogs = selectedCategory === 'All' 
    ? blogs 
    : blogs.filter(blog => blog.category === selectedCategory);

  return (
    <div className="blog-page">
      <div className="blog-hero">
        <div className="blog-hero-content">
          <h1>Blog & Stories</h1>
          <p>Discover insights, tips, and stories from our community</p>
        </div>
      </div>

      <div className="blog-container">
        {/* Category Filter */}
        <div className="blog-filters">
          <div className="filter-label">Filter by Category:</div>
          <div className="filter-buttons">
            {categories.map((category) => (
              <button
                key={category}
                className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Blog Grid */}
        {filteredBlogs.length > 0 ? (
          <div className="blog-grid">
            {filteredBlogs.map((blog) => (
              <BlogCard key={blog.id} blog={blog} />
            ))}
          </div>
        ) : (
          <div className="no-blogs">
            <p>No blogs found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Blog;
