import React, { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const AddProduct = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '', description: '', price: '', category: '', stock: '', imageUrl: ''
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!user || user.role !== 'admin') navigate('/');
  }, [user, navigate]);

  const set = (field) => (e) => setFormData({ ...formData, [field]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${user.token}`
        },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (res.ok) {
        alert('Product created successfully!');
        navigate('/admin/products');
      } else {
        alert(data.message || 'Error creating product');
      }
    } catch (error) {
      console.error(error);
      alert('Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '40px auto', background: '#18181b', padding: '40px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
      <h2 style={{ color: '#f97316', marginBottom: '20px' }}>Add New Product</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <input type="text" placeholder="Product Name" required onChange={set('name')} style={inputStyle} />
        <textarea placeholder="Description" required rows="4" onChange={set('description')} style={{ ...inputStyle, resize: 'vertical' }} />
        <input type="number" placeholder="Price (₹)" required min="0" onChange={set('price')} style={inputStyle} />
        <input type="text" placeholder="Category" required onChange={set('category')} style={inputStyle} />
        <input type="number" placeholder="Stock Quantity" required min="0" onChange={set('stock')} style={inputStyle} />
        <input
          type="url"
          placeholder="Image URL (leave blank for placeholder)"
          value={formData.imageUrl}
          onChange={set('imageUrl')}
          style={inputStyle}
        />
        {formData.imageUrl && (
          <img src={formData.imageUrl} alt="preview" onError={(e) => e.target.style.display='none'}
            style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '8px', border: '1px solid #27272a' }} />
        )}
        <button type="submit" disabled={loading} className="btn" style={{ marginTop: '10px' }}>
          {loading ? 'Creating...' : 'Publish Product'}
        </button>
      </form>
    </div>
  );
};

const inputStyle = {
  padding: '12px', background: '#09090b', border: '1px solid #27272a',
  borderRadius: '6px', color: '#fff', fontSize: '15px', outline: 'none', width: '100%'
};

export default AddProduct;
