import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { createItemApi } from '../services/api';
import ItemForm from '../components/ItemForm.jsx';

export default function AddItem() {
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [form, setForm] = useState({ name:'', category:'General', unit:'pcs', quantity:1, minStock:1, expiryDate:'' });

  const submit = async (e) => {
    e.preventDefault(); setError('');
    try {
      const payload = { ...form };
      if (!payload.expiryDate) delete payload.expiryDate;
      await createItemApi(payload);
      navigate('/inventory');
    } catch (err) { setError(err.response?.data?.message || 'Could not add item'); }
  };

  return (
    <>
      <div className="page-header">
        <h2>Add Grocery Item</h2>
        <p>Fill in the details below to add a product to your inventory.</p>
      </div>
      <div style={{ display:'flex', gap:24, flexWrap:'wrap', alignItems:'flex-start' }}>
        <ItemForm form={form} setForm={setForm} onSubmit={submit} submitLabel="＋ Add to Inventory" error={error} />
        <div style={{ flex:1, minWidth:240 }}>
          <div className="chart-card" style={{ marginBottom:16 }}>
            <h3>💡 Tips</h3>
            <div style={{ display:'flex', flexDirection:'column', gap:10, marginTop:8 }}>
              {[
                ['📦','Set Min Stock Level to get low-stock alerts when you run low.'],
                ['⏰','Add an expiry date to receive expiry warnings ahead of time.'],
                ['🏷️','Use categories to filter and find items faster.'],
              ].map(([icon, tip], i) => (
                <div key={i} style={{ display:'flex', gap:10, fontSize:'.82rem', color:'var(--t3)' }}>
                  <span style={{fontSize:'1rem'}}>{icon}</span><span>{tip}</span>
                </div>
              ))}
            </div>
          </div>
          <Link to="/inventory" className="btn btn-ghost" style={{width:'100%', justifyContent:'center'}}>
            ← Back to Inventory
          </Link>
        </div>
      </div>
    </>
  );
}
