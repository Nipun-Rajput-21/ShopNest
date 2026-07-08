import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import '../styles/profile.css';

const statusSteps = ['Pending', 'Shipped', 'Delivered'];

const StatusTimeline = ({ status }) => {
  const current = statusSteps.indexOf(status);
  return (
    <div className="timeline">
      {statusSteps.map((step, i) => (
        <div key={step} className={`timeline-step ${i <= current ? 'done' : ''}`}>
          <div className="timeline-dot">{i <= current ? '✓' : i + 1}</div>
          <span className="timeline-label">{step}</span>
          {i < statusSteps.length - 1 && <div className={`timeline-line ${i < current ? 'done' : ''}`} />}
        </div>
      ))}
    </div>
  );
};

const Profile = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    if (!user) { navigate('/login'); return; }
    const fetchOrders = async () => {
      try {
        const res = await fetch('/api/orders/myorders', {
          headers: { Authorization: `Bearer ${user.token}` }
        });
        const data = await res.json();
        if (res.ok) {
          setOrders(Array.isArray(data) ? data.slice().reverse() : []);
        } else {
          if (res.status === 401) { logout(); navigate('/login'); }
          setOrders([]);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [user, navigate, logout]);

  if (!user) return null;

  const statusColor = (s) =>
    s === 'Delivered' ? '#10b981' : s === 'Shipped' ? '#3b82f6' : '#f59e0b';
  const statusBg = (s) =>
    s === 'Delivered' ? 'rgba(16,185,129,0.1)' : s === 'Shipped' ? 'rgba(59,130,246,0.1)' : 'rgba(245,158,11,0.1)';

  return (
    <div className="profile-page">

      {/* Profile Card */}
      <div className="profile-card">
        <div className="profile-avatar">{user.name.charAt(0).toUpperCase()}</div>
        <div className="profile-info">
          <h2 className="profile-name">{user.name}</h2>
          <p className="profile-email">{user.email}</p>
          <span className="profile-badge">{user.role.toUpperCase()}</span>
        </div>
        <button onClick={() => { logout(); navigate('/login'); }} className="btn profile-logout">
          Logout
        </button>
      </div>

      {/* Order History */}
      <div className="order-history">
        <div className="order-history-header">
          <h3>Order History</h3>
          <span className="order-count">{orders.length} order{orders.length !== 1 ? 's' : ''}</span>
        </div>

        {loading ? (
          <div className="profile-loading">Loading your orders...</div>
        ) : orders.length === 0 ? (
          <div className="no-orders">
            <div className="no-orders-icon">🛍️</div>
            <p>You haven't placed any orders yet.</p>
            <Link to="/shop" className="btn">Start Shopping</Link>
          </div>
        ) : (
          orders.map(order => (
            <div key={order._id} className="order-card">

              {/* Order Header */}
              <div className="order-header" onClick={() => setExpanded(expanded === order._id ? null : order._id)}>
                <div className="order-meta">
                  <div>
                    <span className="order-label">Order ID</span>
                    <span className="order-value">#{order._id.slice(-8).toUpperCase()}</span>
                  </div>
                  <div>
                    <span className="order-label">Placed On</span>
                    <span className="order-value">{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                  </div>
                  <div>
                    <span className="order-label">Total</span>
                    <span className="order-value order-total">₹{order.totalAmount.toFixed(2)}</span>
                  </div>
                  <div>
                    <span className="order-label">Payment</span>
                    <span className="order-value">{order.paymentMethod || 'COD'}</span>
                  </div>
                </div>
                <div className="order-right">
                  <span className="order-status-badge" style={{ background: statusBg(order.status), color: statusColor(order.status) }}>
                    {order.status}
                  </span>
                  <span className="order-toggle">{expanded === order._id ? '▲' : '▼'}</span>
                </div>
              </div>

              {/* Order Details (expanded) */}
              {expanded === order._id && (
                <div className="order-details">

                  {/* Status Timeline */}
                  <StatusTimeline status={order.status} />

                  {/* Items */}
                  <div className="order-items-section">
                    <h4>Items Ordered</h4>
                    <div className="order-items-list">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="order-item-row">
                          <div className="order-item-info">
                            <span className="order-item-name">{item.productId?.name || item.name || `Product #${String(item.productId?._id || item.productId).slice(-6)}`}</span>
                            <span className="order-item-qty">× {item.qty}</span>
                          </div>
                          <span className="order-item-price">₹{(item.price * item.qty).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                    <div className="order-items-total">
                      <span>Total Amount</span>
                      <span style={{ color: '#10b981', fontWeight: 700 }}>₹{order.totalAmount.toFixed(2)}</span>
                    </div>
                  </div>

                  {/* Shipping Address */}
                  <div className="order-address-section">
                    <h4>Shipping Address</h4>
                    <div className="order-address-box">
                      <p className="addr-name">{order.address.fullName}</p>
                      <p>{order.address.street}</p>
                      <p>{order.address.city}, {order.address.postalCode}</p>
                      <p>{order.address.country}</p>
                    </div>
                  </div>

                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Profile;
