import React, { useState, useContext } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { clearCart } from '../redux/cartSlice';
import '../styles/checkout.css';

const Checkout = () => {
  const { user } = useContext(AuthContext);
  const cartItems = useSelector((state) => state.cart.cartItems);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [address, setAddress] = useState({ fullName: '', street: '', city: '', postalCode: '', country: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const totalPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

  const saveOrder = async () => {
    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${user.token}` },
      body: JSON.stringify({
        items: cartItems,
        address,
        paymentId: null,
        paymentMethod: 'Razorpay'
      })
    });

    if (res.ok) {
      dispatch(clearCart());
      navigate('/ordersuccess');
      return;
    }

    const d = await res.json();
    if (d.staleCart) {
      dispatch(clearCart());
      setError('Your cart had outdated items and has been cleared. Please add products again.');
    } else {
      setError(d.message || 'Order failed');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!user) {
      navigate('/login');
      return;
    }

    if (!address.fullName || !address.street || !address.city || !address.postalCode || !address.country) {
      return setError('Please fill all address fields');
    }

    setLoading(true);
    try {
      await saveOrder();
    } finally {
      setLoading(false);
    }
  };

  const addr = (f) => (e) => setAddress({ ...address, [f]: e.target.value });

  return (
    <div className="co-page">
      <div className="co-header">
        <h2 className="gradient-heading" style={{ marginBottom: 4 }}>Checkout</h2>
        <div className="co-steps">
          <div className="co-step active">1 Shipping</div>
          <div className="co-step-line" />
          <div className="co-step active">2 Online Order</div>
        </div>
      </div>

      <div className="co-layout">
        {/* ── Left: Form ── */}
        <div className="co-form-col">
          <form onSubmit={handleSubmit} noValidate>
            <div className="co-card">
              <h3 className="co-section-title">📦 Shipping Address</h3>
              <div className="co-fields">
                <input className="co-input" placeholder="Full Name" value={address.fullName} onChange={addr('fullName')} />
                <input className="co-input" placeholder="Street Address" value={address.street} onChange={addr('street')} />
                <div className="co-row">
                  <input className="co-input" placeholder="City" value={address.city} onChange={addr('city')} />
                  <input className="co-input" placeholder="Postal Code" value={address.postalCode} onChange={addr('postalCode')} />
                </div>
                <input className="co-input" placeholder="Country" value={address.country} onChange={addr('country')} />
              </div>

              {error && <div className="co-error">{error}</div>}

              <button
                type="submit"
                className="btn"
                style={{ width: '100%', marginTop: 16, padding: 16, fontSize: '1rem' }}
                disabled={loading}
              >
                {loading ? <span className="co-spinner" /> : `🛒 Online Order ₹${Number(totalPrice).toLocaleString('en-IN')}`}
              </button>
            </div>
          </form>
        </div>

        {/* ── Right: Order Summary ── */}
        <div className="co-summary-col">
          <div className="co-card">
            <h3 className="co-section-title">🧾 Order Summary</h3>
            <div className="co-items-list">
              {cartItems.map(item => (
                <div key={item.productId} className="co-item-row">
                  <img src={item.imageUrl} alt={item.name} className="co-item-img" onError={e => e.target.style.display = 'none'} />
                  <div className="co-item-info">
                    <span className="co-item-name">{item.name}</span>
                    <span className="co-item-qty">× {item.qty}</span>
                  </div>
                  <span className="co-item-price">₹{Number(item.price * item.qty).toLocaleString('en-IN')}</span>
                </div>
              ))}
            </div>
            <div className="co-summary-totals">
              <div className="co-total-row"><span>Subtotal</span><span>₹{Number(totalPrice).toLocaleString('en-IN')}</span></div>
              <div className="co-total-row"><span>Shipping</span><span style={{ color: '#10b981' }}>FREE</span></div>
              <div className="co-total-row grand"><span>Total</span><span>₹{Number(totalPrice).toLocaleString('en-IN')}</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;

