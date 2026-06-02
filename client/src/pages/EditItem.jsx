import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { getItemApi, updateItemApi } from '../services/api';
import ItemForm from '../components/ItemForm.jsx';

export default function EditItem() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(null);

  useEffect(() => {
    getItemApi(id).then(({ data }) => {
      setForm({ name:data.name, category:data.category, unit:data.unit,
        quantity:data.quantity, minStock:data.minStock,
        expiryDate: data.expiryDate ? data.expiryDate.substring(0,10) : '' });
    }).catch(() => setError('Item not found')).finally(() => setLoading(false));
  }, [id]);

  const submit = async (e) => {
    e.preventDefault(); setError('');
    try {
      const payload = { ...form };
      if (!payload.expiryDate) payload.expiryDate = null;
      await updateItemApi(id, payload);
      navigate('/inventory');
    } catch (err) { setError(err.response?.data?.message || 'Could not update item'); }
  };

  if (loading) return <div className="loading-screen"><div className="spinner"/>Loading...</div>;
  if (!form) return <div className="loading-screen">{error}</div>;

  return (
    <>
      <div className="page-header">
        <h2>Edit Item</h2>
        <p>Update the details for this product.</p>
      </div>
      <div style={{ display:'flex', gap:24, flexWrap:'wrap', alignItems:'flex-start' }}>
        <ItemForm form={form} setForm={setForm} onSubmit={submit} submitLabel="💾 Save Changes" error={error} />
        <Link to="/inventory" className="btn btn-ghost" style={{marginTop:8}}>← Cancel</Link>
      </div>
    </>
  );
}
