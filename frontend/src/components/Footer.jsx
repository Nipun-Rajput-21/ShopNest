import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/footer.css';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) { setSubscribed(true); setEmail(''); }
  };

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-grid">

          {/* Brand */}
          <div>
            <div className="footer-brand-logo">
              <img src="/ShopNestLogo.png" alt="ShopNest"
                style={{ width: 36, height: 36, borderRadius: 8, objectFit: 'cover' }} />
              <span>Shop<em>Nest</em></span>
            </div>
            <p className="footer-tagline">
              Your one-stop destination for premium products across electronics, fashion, furniture, beauty and more.
            </p>
            <div className="footer-socials">
              {[
                { icon: '𝕏', label: 'Twitter' },
                { icon: 'in', label: 'LinkedIn' },
                { icon: 'f', label: 'Facebook' },
                { icon: '▶', label: 'YouTube' },
              ].map(s => (
                <button key={s.label} className="social-btn" title={s.label}>{s.icon}</button>
              ))}
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <div className="footer-col-title">Shop</div>
            <div className="footer-links">
              <Link to="/shop">All Products</Link>
              <Link to="/shop?category=Electronics">Electronics</Link>
              <Link to="/shop?category=Clothing">Clothing</Link>
              <Link to="/shop?category=Furniture">Furniture</Link>
              <Link to="/shop?category=Beauty">Beauty</Link>
              <Link to="/shop?category=Sports">Sports</Link>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <div className="footer-col-title">Company</div>
            <div className="footer-links">
              <Link to="/about">About Us</Link>
              <Link to="/return">Return Policy</Link>
              <Link to="/disclaimer">Disclaimer</Link>
              <Link to="/profile">My Account</Link>
              <Link to="/cart">Cart</Link>
            </div>
          </div>

          {/* Newsletter */}
          <div className="footer-newsletter">
            <div className="footer-col-title">Stay Updated</div>
            <p>Get the latest deals, product launches, and offers straight to your inbox.</p>
            {subscribed ? (
              <p style={{ color: '#10b981', fontWeight: 600, fontSize: '0.88rem' }}>
                ✓ You're subscribed!
              </p>
            ) : (
              <form className="newsletter-form" onSubmit={handleSubscribe}>
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="newsletter-input"
                  required
                />
                <button type="submit" className="newsletter-btn">Subscribe</button>
              </form>
            )}

            <div className="footer-badges">
              {[
                ['🔒', 'Secure Payments'],
                ['🚚', 'Free Shipping'],
                ['↩️', '30-Day Returns'],
              ].map(([icon, label]) => (
                <div key={label} className="trust-badge">
                  <span>{icon}</span>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p className="footer-copy">
            © {new Date().getFullYear()} ShopNest. All rights reserved. Built with ❤️ using MERN Stack.
          </p>
          <div className="footer-bottom-links">
            <Link to="/disclaimer">Privacy Policy</Link>
            <Link to="/disclaimer">Terms of Service</Link>
            <Link to="/return">Refund Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
