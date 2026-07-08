import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '60vh',
      textAlign: 'center',
      padding: '2rem'
    }}>
      <h1 style={{ fontSize: '6rem', margin: 0, color: '#6366f1' }}>404</h1>
      <h2 style={{ fontSize: '2rem', marginTop: '1rem' }}>Page Not Found</h2>
      <p style={{ color: '#666', marginTop: '1rem' }}>
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link to="/" className="btn" style={{ marginTop: '2rem' }}>
        Go Back Home
      </Link>
    </div>
  );
};

export default NotFound;
