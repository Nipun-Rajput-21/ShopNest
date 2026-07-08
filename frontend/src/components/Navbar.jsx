import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { useSelector } from 'react-redux';
import '../styles/navbar.css';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const cartItems = useSelector((state) => state.cart.cartItems);
  const navigate = useNavigate();

  const totalQty = cartItems.reduce((acc, item) => acc + item.qty, 0);

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">
          <img src="/ShopNestLogo.png" alt="ShopNest"
            style={{ height: '34px', width: '34px', borderRadius: '8px', objectFit: 'cover' }} />
          Shop<span>Nest</span>
        </Link>
      </div>

      <ul className="navbar-links">
        <li><Link to="/shop">Shop</Link></li>
        <li>
          <Link to="/cart" className="cart-link">
            🛒 Cart
            {totalQty > 0 && <span className="cart-badge">{totalQty}</span>}
          </Link>
        </li>
        {user ? (
          <>
            <li><Link to="/profile">👤 {user.name.split(' ')[0]}</Link></li>
            {user.role === 'admin' && <li><Link to="/admin">⚙️ Admin</Link></li>}
            <li><button onClick={() => { logout(); navigate('/login'); }} className="btn-logout">Logout</button></li>
          </>
        ) : (
          <>
            <li><Link to="/login">Login</Link></li>
            <li><Link to="/register" className="btn" style={{ padding: '8px 18px', fontSize: '14px' }}>Sign Up</Link></li>
          </>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;
