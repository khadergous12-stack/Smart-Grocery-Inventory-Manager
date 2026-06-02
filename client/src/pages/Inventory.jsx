import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { getItemsApi, changeQtyApi, deleteItemApi } from '../services/api';
import ItemCard from '../components/ItemCard.jsx';

const CATEGORIES = ['All','General','Dairy','Produce','Grains','Bakery','Snacks','Beverages'];

export default function Inventory() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try { const { data } = await getItemsApi({ search, category }); setItems(data); }
    finally { setLoading(false); }
  }, [search, category]);

  useEffect(() => { const t = setTimeout(load, 250); return () => clearTimeout(t); }, [load]);

  const handleQty = async (id, change) => {
    const { data } = await changeQtyApi(id, change);
    setItems(prev => prev.map(i => i._id === id ? data : i));
  };
  const handleDelete = async (id) => {
    if (!window.confirm('Delete this item from inventory?')) return;
    await deleteItemApi(id);
    setItems(prev => prev.filter(i => i._id !== id));
  };

  const low = items.filter(i => i.quantity <= i.minStock).length;

  return (
    <>
      <div className="page-header">
        <h2>All Items</h2>
        <p>{items.length} items total{low > 0 ? ` · ${low} low on stock` : ' · All stocked up ✓'}</p>
      </div>

      <div className="toolbar">
        <span style={{ fontSize:'.82rem', color:'var(--t3)', fontWeight:600 }}>🔍</span>
        <input
          placeholder="Search by name..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <select value={category} onChange={e => setCategory(e.target.value)}>
          {CATEGORIES.map(c => <option key={c}>{c}</option>)}
        </select>
        <Link className="btn btn-primary" to="/add">＋ Add Item</Link>
      </div>

      {loading ? (
        <div className="loading-screen"><div className="spinner" /> Loading items...</div>
      ) : items.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📦</div>
          <h3>No items found</h3>
          <p>{search ? 'Try a different search term.' : 'Add your first grocery item to get started.'}</p>
          <Link className="btn btn-primary" to="/add" style={{marginTop:16}}>＋ Add First Item</Link>
        </div>
      ) : (
        <div className="item-grid">
          {items.map(item => (
            <ItemCard key={item._id} item={item} onChangeQty={handleQty} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </>
  );
}
