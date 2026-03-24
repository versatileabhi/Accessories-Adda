import React from 'react';
import { Link } from 'react-router-dom';

const BlogCard = ({ blog }) => {
  return (
    <Link to={`/blog/${blog.slug}`} className="blog-card-link">
      <article className="blog-card">
        <div className="blog-card-image">
          <img src={blog.thumbnail} alt={blog.title} />
          <span className="blog-category-badge">{blog.category}</span>
        </div>
        <div className="blog-card-content">
          <h3 className="blog-card-title">{blog.title}</h3>
          <p className="blog-card-excerpt">{blog.excerpt}</p>
          <div className="blog-card-meta">
            <div className="blog-card-author">
              <div className="blog-author-avatar">{blog.authorInitials}</div>
              <div>
                <div className="blog-author-name">{blog.author}</div>
                <div className="blog-author-date">{blog.date}</div>
              </div>
            </div>
            <div className="blog-card-read-time">{blog.readTime}</div>
          </div>
        </div>
      </article>
    </Link>
  );
};

export default BlogCard;
