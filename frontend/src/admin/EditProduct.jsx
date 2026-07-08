import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useParams, useNavigate } from 'react-router-dom';

const EditProduct = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '', description: '', price: '', category: '', stock: '', imageUrl: ''
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      const res = await fetch(`/api/products/${id}`);
      const data = await res.json();
      setFormData({
        name: data.name, description: data.description, price: data.price,
        category: data.category, stock: data.stock, imageUrl: data.imageUrl || ''
      });
    };
    fetchProduct();
  }, [id]);

  const set = (field) => (e) => setFormData({ ...formData, [field]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(`/api/products/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${user.token}`
        },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        alert('Product updated successfully!');
        navigate('/admin/products');
      } else {
        const data = await res.json();
        alert(data.message || 'Update failed');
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
      <h2 style={{ color: '#f97316', marginBottom: '20px' }}>Edit Product</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <input type="text" placeholder="Product Name" required value={formData.name} onChange={set('name')} style={inputStyle} />
        <textarea placeholder="Description" required rows="4" value={formData.description} onChange={set('description')} style={{ ...inputStyle, resize: 'vertical' }} />
        <input type="number" placeholder="Price (₹)" required value={formData.price} onChange={set('price')} style={inputStyle} />
        <input type="text" placeholder="Category" required value={formData.category} onChange={set('category')} style={inputStyle} />
        <input type="number" placeholder="Stock" required value={formData.stock} onChange={set('stock')} style={inputStyle} />
        <input type="url" placeholder="Image URL" value={formData.imageUrl} onChange={set('imageUrl')} style={inputStyle} />
        {formData.imageUrl && (
          <img src={formData.imageUrl} alt="preview" onError={(e) => e.target.style.display='none'}
            style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '8px', border: '1px solid #27272a' }} />
        )}
        <button type="submit" disabled={loading} className="btn" style={{ marginTop: '10px' }}>
          {loading ? 'Updating...' : 'Update Product'}
        </button>
      </form>
    </div>
  );
};

const inputStyle = {
  padding: '12px', background: '#09090b', border: '1px solid #27272a',
  borderRadius: '6px', color: '#fff', fontSize: '15px', outline: 'none', width: '100%'
};

export default EditProduct;
