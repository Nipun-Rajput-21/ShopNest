import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import '../styles/product.css';

const categories = [
  { name: 'Electronics', emoji: '⚡', color: 'rgba(59,130,246,0.15)', border: 'rgba(59,130,246,0.3)' },
  { name: 'Clothing', emoji: '👕', color: 'rgba(16,185,129,0.15)', border: 'rgba(16,185,129,0.3)' },
  { name: 'Furniture', emoji: '🪑', color: 'rgba(245,158,11,0.15)', border: 'rgba(245,158,11,0.3)' },
  { name: 'Beauty', emoji: '✨', color: 'rgba(236,72,153,0.15)', border: 'rgba(236,72,153,0.3)' },
  { name: 'Sports', emoji: '🏋️', color: 'rgba(249,115,22,0.15)', border: 'rgba(249,115,22,0.3)' },
  { name: 'Kitchen', emoji: '🍳', color: 'rgba(139,92,246,0.15)', border: 'rgba(139,92,246,0.3)' },
  { name: 'Books', emoji: '📚', color: 'rgba(20,184,166,0.15)', border: 'rgba(20,184,166,0.3)' },
];

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/products')
      .then(r => r.json())
      .then(data => setProducts(Array.isArray(data) ? data.slice(0, 8) : []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      {/* Hero */}
      <div className="hero-banner">
        <h1>Shop Smart,<br /><span>Live Better</span></h1>
        <p>Discover thousands of premium products at unbeatable prices.</p>
        <div className="hero-actions">
          <Link to="/shop" className="btn" style={{ padding: '14px 36px', fontSize: '1rem' }}>
            Explore Shop →
          </Link>
          <Link to="/about" className="btn-outline">About Us</Link>
        </div>
      </div>

      {/* Categories */}
      <div style={{ marginBottom: '60px' }}>
        <span className="section-label">Browse by Category</span>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '16px' }}>
          {categories.map(cat => (
            <Link
              key={cat.name}
              to={`/shop?category=${cat.name}`}
              style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                padding: '10px 18px', borderRadius: '12px',
                background: cat.color, border: `1px solid ${cat.border}`,
                color: '#fff', fontSize: '0.9rem', fontWeight: '600',
                transition: 'transform 0.2s ease',
              }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <span style={{ fontSize: '1.1rem' }}>{cat.emoji}</span>
              {cat.name}
            </Link>
          ))}
        </div>
      </div>

      {/* Featured Products */}
      <div className="section-header">
        <div>
          <span className="section-label">Handpicked for you</span>
          <h2 className="gradient-heading" style={{ marginBottom: 0 }}>Featured Products</h2>
        </div>
        <Link to="/shop" className="view-all-link">View all →</Link>
      </div>

      {loading ? (
        <div className="spinner-wrap"><div className="spinner" /></div>
      ) : (
        <div className="product-grid">
          {products.map(product => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
