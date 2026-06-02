import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getShoppingListApi } from '../services/api';

export default function ShoppingList() {
  const [list, setList] = useState([]);
  const [checked, setChecked] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getShoppingListApi().then(({ data }) => setList(data)).finally(() => setLoading(false));
  }, []);

  const toggle = (id) => setChecked(c => ({ ...c, [id]: !c[id] }));
  const doneCount = Object.values(checked).filter(Boolean).length;

  if (loading) return <div className="loading-screen"><div className="spinner"/>Generating list...</div>;

  return (
    <>
      <div className="page-header">
        <h2>Shopping List</h2>
        <p>Auto-generated from items at or below their minimum stock level.</p>
      </div>

      {list.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🎉</div>
          <h3>You're fully stocked!</h3>
          <p>No items are below their minimum level right now. Nothing to buy.</p>
          <Link to="/inventory" className="btn btn-primary" style={{marginTop:16}}>View Inventory</Link>
        </div>
      ) : (
        <>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:16 }}>
            <div style={{ display:'flex', gap:12, flexWrap:'wrap' }}>
              <span style={{ fontSize:'.82rem', color:'var(--t3)' }}>{list.length} items to buy</span>
              {doneCount > 0 && <span style={{ fontSize:'.82rem', color:'var(--g1)' }}>✓ {doneCount} checked off</span>}
            </div>
            {doneCount > 0 && (
              <button className="btn btn-ghost btn-sm" onClick={() => setChecked({})}>Clear checks</button>
            )}
          </div>

          {/* Progress bar */}
          <div style={{ height:6, background:'var(--surface2)', borderRadius:3, marginBottom:20, overflow:'hidden' }}>
            <div style={{ height:'100%', width:`${(doneCount/list.length)*100}%`,
              background:'linear-gradient(90deg,var(--g1),var(--blue))',
              borderRadius:3, transition:'width .3s ease' }} />
          </div>

          <div style={{ display:'flex', flexDirection:'column', gap:8, maxWidth:640 }}>
            {list.map(item => (
              <div
                key={item._id}
                className={`shop-item ${checked[item._id] ? 'checked' : ''}`}
                onClick={() => toggle(item._id)}
              >
                <div className={`shop-check`}>
                  {checked[item._id] && '✓'}
                </div>
                <div style={{ flex:1 }}>
                  <div className="shop-name">{item.name}</div>
                  <div className="shop-cat">{item.category} · Currently: {item.currentQty} {item.unit}</div>
                </div>
                <span className="shop-qty">Buy ~{item.suggestedQty} {item.unit}</span>
              </div>
            ))}
          </div>

          <p style={{ fontSize:'.75rem', color:'var(--t3)', marginTop:16 }}>
            💡 Suggested quantities restock you to ~2× your minimum level. Tap to check off items as you shop.
          </p>
        </>
      )}
    </>
  );
}
