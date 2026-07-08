import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/cartSlice';
import '../styles/product.css';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [imgError, setImgError] = useState(false);
  const [added, setAdded] = useState(false);
  const dispatch = useDispatch();

  useEffect(() => {
    fetch(`/api/products/${id}`)
      .then(r => r.json())
      .then(data => setProduct(data?._id ? data : null))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;
    dispatch(addToCart({
      productId: product._id,
      name: product.name,
      price: Number(product.price),
      imageUrl: product.imageUrl,
      qty: 1
    }));
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (loading) return (
    <div className="spinner-wrap"><div className="spinner" /></div>
  );

  if (!product) return (
    <div style={{ textAlign: 'center', padding: '80px', color: '#71717a' }}>
      <div style={{ fontSize: '3rem', marginBottom: '16px' }}>😕</div>
      <p style={{ fontSize: '1.1rem' }}>Product not found.</p>
      <Link to="/shop" className="btn" style={{ marginTop: '20px', display: 'inline-block' }}>Back to Shop</Link>
    </div>
  );

  const renderStars = (rating) => '★'.repeat(Math.round(rating)) + '☆'.repeat(5 - Math.round(rating));

  return (
    <div className="product-detail-wrapper">
      {/* Breadcrumb */}
      <div className="breadcrumb">
        <Link to="/">Home</Link>
        <span className="breadcrumb-sep">›</span>
        <Link to="/shop">Shop</Link>
        <span className="breadcrumb-sep">›</span>
        <Link to={`/shop?category=${product.category}`}>{product.category}</Link>
        <span className="breadcrumb-sep">›</span>
        <span style={{ color: '#fff' }}>{product.name}</span>
      </div>

      <div className="product-detail">
        {/* Image */}
        <div className="detail-image-container">
          {!imgError && product.imageUrl ? (
            <img
              src={product.imageUrl}
              alt={product.name}
              className="detail-image"
              onError={() => setImgError(true)}
            />
          ) : (
            <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '5rem', background: '#18181b' }}>
              🛍️
            </div>
          )}
        </div>

        {/* Info */}
        <div className="detail-info">
          <div className="detail-category">{product.category}</div>
          <h1 className="detail-name">{product.name}</h1>

          <div className="detail-rating-row">
            <span className="detail-stars">{renderStars(product.ratings || 4.5)}</span>
            <span style={{ color: '#f97316', fontWeight: 700 }}>{product.ratings || '4.5'}</span>
            <span className="detail-reviews">({product.numReviews || 0} reviews)</span>
          </div>

          <div className="detail-price">₹{Number(product.price).toLocaleString('en-IN')}</div>

          <div className="detail-divider" />

          <div className="detail-desc-label">Description</div>
          <p className="detail-description">{product.description}</p>

          <span className={`stock-badge ${product.stock > 0 ? 'in-stock' : 'out-stock'}`}>
            {product.stock > 0 ? `✓ In Stock — ${product.stock} units available` : '✕ Out of Stock'}
          </span>

          <button
            onClick={handleAddToCart}
            className="btn btn-add-cart"
            disabled={product.stock === 0}
            style={added ? { background: 'linear-gradient(135deg,#10b981,#059669)' } : {}}
          >
            {added ? '✓ Added to Cart!' : '🛒 Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
