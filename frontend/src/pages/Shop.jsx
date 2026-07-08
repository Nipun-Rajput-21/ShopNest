import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import '../styles/product.css';

const useQuery = () => new URLSearchParams(useLocation().search);

const Shop = () => {
  const query = useQuery();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState(query.get('category') || '');

  const categories = ['All', 'Electronics', 'Clothing', 'Furniture', 'Beauty', 'Sports', 'Kitchen', 'Books'];

  useEffect(() => {
    fetch('/api/products')
      .then(r => r.json())
      .then(data => setProducts(Array.isArray(data) ? data : []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filtered = products.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchCat = !category || category === 'All' ? true : p.category === category;
    return matchSearch && matchCat;
  });

  return (
    <div>
      <div style={{ marginBottom: '8px' }}>
        <span className="section-label">Our Store</span>
        <h2 className="gradient-heading">All Products</h2>
      </div>

      <div className="shop-controls">
        <input
          type="text"
          placeholder="🔍  Search products..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="search-bar"
        />
        <select
          className="filter-select"
          value={category}
          onChange={e => setCategory(e.target.value)}
        >
          {categories.map(c => (
            <option key={c} value={c === 'All' ? '' : c}>{c}</option>
          ))}
        </select>
      </div>

      {!loading && (
        <p className="results-count">
          Showing <strong style={{ color: '#fff' }}>{filtered.length}</strong> product{filtered.length !== 1 ? 's' : ''}
          {category ? ` in ${category}` : ''}
          {search ? ` for "${search}"` : ''}
        </p>
      )}

      {loading ? (
        <div className="spinner-wrap"><div className="spinner" /></div>
      ) : filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px', color: '#71717a' }}>
          <div style={{ fontSize: '3rem', marginBottom: '16px' }}>🔍</div>
          <p>No products found. Try a different search.</p>
        </div>
      ) : (
        <div className="product-grid">
          {filtered.map(product => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Shop;
