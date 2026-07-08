import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/product.css';

const categoryEmoji = {
  Electronics: '⚡', Clothing: '👕', Furniture: '🪑',
  Beauty: '✨', Sports: '🏋️', Kitchen: '🍳', Books: '📚'
};

const ProductCard = ({ product }) => {
  const [imgError, setImgError] = useState(false);
  const emoji = categoryEmoji[product.category] || '🛍️';

  return (
    <div className="product-card">
      <div className="product-image-wrap">
        {!imgError && product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            className="product-image"
            loading="lazy"
            decoding="async"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="product-image-placeholder">{emoji}</div>
        )}
      </div>

      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3>{product.name}</h3>

        <div className="product-bottom">
          <span className="price">₹{Number(product.price).toLocaleString('en-IN')}</span>
          <span className="product-rating">
            <span className="star">★</span> {product.ratings || '4.5'}
          </span>
        </div>

        <Link to={`/product/${product._id}`} className="btn btn-card">View Details</Link>
      </div>
    </div>
  );
};

export default ProductCard;
