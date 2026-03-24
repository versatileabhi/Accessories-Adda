import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { getBlogBySlug, blogs } from '../data/blogs';
import RelatedProducts from '../components/RelatedProducts';
import '../styles/Blog.css';

const BlogDetail = () => {
  const { slug } = useParams();
  const blog = getBlogBySlug(slug);

  if (!blog) {
    return (
      <div className="blog-detail-not-found">
        <h1>Blog post not found</h1>
        <Link to="/blog" className="back-to-blogs-btn">← Back to Blogs</Link>
      </div>
    );
  }

  // Get related blogs from same category
  const relatedBlogs = blogs.filter(
    b => b.category === blog.category && b.id !== blog.id
  ).slice(0, 3);

  return (
    <div className="blog-detail-page">
      {/* Hero Section */}
      <div className="blog-detail-hero">
        <img src={blog.thumbnail} alt={blog.title} className="blog-hero-image" />
        <div className="blog-hero-overlay">
          <div className="blog-hero-content">
            <div className="blog-breadcrumb">
              <Link to="/blog">Blog</Link> / <span>{blog.category}</span>
            </div>
            <h1 className="blog-detail-title">{blog.title}</h1>
            <div className="blog-detail-meta-hero">
              <div className="blog-author-info">
                <div className="blog-author-avatar-large">{blog.authorInitials}</div>
                <div>
                  <div className="blog-author-name-large">{blog.author}</div>
                  <div className="blog-author-date-large">{blog.date}</div>
                </div>
              </div>
              <span className="blog-read-time-large">{blog.readTime}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="blog-content-wrapper">
        <article className="blog-content-main">
          <div className="blog-article-content">
            {blog.content.split('\n\n').map((paragraph, index) => {
              if (paragraph.startsWith('**')) {
                // Handle bold headers
                const cleanText = paragraph.replace(/\*\*/g, '');
                return (
                  <h3 key={index} className="blog-section-header">
                    {cleanText}
                  </h3>
                );
              }
              return (
                <p key={index} className="blog-paragraph">
                  {paragraph}
                </p>
              );
            })}
          </div>

          {/* Blog Meta Info */}
          <div className="blog-detail-footer">
            <div className="blog-footer-left">
              <span className="blog-category-tag">{blog.category}</span>
            </div>
            <div className="blog-footer-right">
              <span className="blog-share-text">Share this post</span>
              <div className="blog-share-icons">
                <a href="#" className="share-icon" title="Share on Facebook">f</a>
                <a href="#" className="share-icon" title="Share on Twitter">𝕏</a>
                <a href="#" className="share-icon" title="Share on LinkedIn">in</a>
              </div>
            </div>
          </div>

          {/* Related Blogs */}
          {relatedBlogs.length > 0 && (
            <div className="blog-related-section">
              <h3>Related Articles</h3>
              <div className="blog-related-list">
                {relatedBlogs.map((relatedBlog) => (
                  <Link 
                    key={relatedBlog.id} 
                    to={`/blog/${relatedBlog.slug}`}
                    className="blog-related-item"
                  >
                    <img src={relatedBlog.thumbnail} alt={relatedBlog.title} />
                    <div>
                      <h4>{relatedBlog.title}</h4>
                      <p>{relatedBlog.readTime}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <Link to="/blog" className="back-to-blogs-btn">← Back to All Articles</Link>
        </article>

        {/* Sidebar */}
        <aside className="blog-sidebar">
          <div className="sidebar-box">
            <h3>Author</h3>
            <div className="sidebar-author">
              <div className="blog-author-avatar-xl">{blog.authorInitials}</div>
              <div>
                <h4>{blog.author}</h4>
                <p>Contributing Writer</p>
              </div>
            </div>
          </div>

          <div className="sidebar-box">
            <h3>Share Article</h3>
            <div className="share-buttons-vertical">
              <button className="share-btn" title="Share on Facebook">📘 Facebook</button>
              <button className="share-btn" title="Share on Twitter">𝕏 Twitter</button>
              <button className="share-btn" title="Share on LinkedIn">💼 LinkedIn</button>
              <button className="share-btn" title="Copy link">🔗 Copy Link</button>
            </div>
          </div>
        </aside>
      </div>

      {/* Related Products Section */}
      <RelatedProducts products={blog.relatedProducts} />
    </div>
  );
};

export default BlogDetail;
