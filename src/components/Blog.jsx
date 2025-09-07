import React, { useState, useEffect } from 'react';
import './Blog.css';

const Blog = () => {
  const [blogPosts, setBlogPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchMediumPosts();
  }, []);

  const fetchMediumPosts = async () => {
    try {
      // Using CORS proxy to avoid CORS issues
      const response = await fetch(
        `https://api.rss2json.com/v1/api.json?rss_url=https://https://medium.com/@vankar262`
      );
      
      if (!response.ok) {
        throw new Error('Failed to fetch blog posts');
      }
      
      const data = await response.json();
      
      if (data.status === 'ok') {
        setBlogPosts(data.items);
      } else {
        throw new Error('Invalid response from Medium');
      }
    } catch (err) {
      setError(err.message);
      console.error('Error fetching Medium posts:', err);
    } finally {
      setLoading(false);
    }
  };

  const extractImageFromContent = (content) => {
    const imgRegex = /<img[^>]+src="([^">]+)"/;
    const match = content.match(imgRegex);
    return match ? match[1] : '/blog-placeholder.jpg';
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  if (loading) {
    return (
      <section id="blog" className="blog section">
        <div className="container">
          <h2 className="section-title">My Blogs</h2>
          <div className="loading">Loading blogs...</div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="blog" className="blog section">
        <div className="container">
          <h2 className="section-title">My Blogs</h2>
          <div className="error">
            <p>Error loading blogs: {error}</p>
            <button onClick={fetchMediumPosts} className="btn">Try Again</button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="blog" className="blog section">
      <div className="container">
        <h2 className="section-title">My Blogs</h2>
        <div className="blog-intro">
          <p>
            I regularly write about data science, machine learning, and programming on Medium. 
            Here are some of my recent articles.
          </p>
          <a 
            href="https://medium.com/@neelvankar" 
            className="btn"
            target="_blank"
            rel="noopener noreferrer"
          >
            View All on Medium
          </a>
        </div>
        
        {blogPosts.length === 0 ? (
          <div className="no-posts">
            <p>No blog posts found.</p>
          </div>
        ) : (
          <div className="blog-grid">
            {blogPosts.map((post, index) => (
              <a key={index} href={post.link} className="blog-card" target="_blank" rel="noopener noreferrer">
                <div className="blog-image">
                  <img src={extractImageFromContent(post.content)} alt={post.title} />
                </div>
                <div className="blog-content">
                  <h3 className="blog-title">{post.title}</h3>
                  <p className="blog-excerpt">
                    {post.description.replace(/<[^>]*>/g, '').substring(0, 120)}...
                  </p>
                  <div className="blog-meta">
                    <span className="blog-date">{formatDate(post.pubDate)}</span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Blog;