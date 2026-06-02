import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getLowStockApi, getExpiringApi } from '../services/api';

function daysLeft(date) {
  return Math.ceil((new Date(date).getTime() - Date.now()) / 86400000);
}

export default function Alerts() {
  const [lowStock, setLowStock] = useState([]);
  const [expiring, setExpiring] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getLowStockApi(), getExpiringApi(7)])
      .then(([low, exp]) => { setLowStock(low.data); setExpiring(exp.data); })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading-screen"><div className="spinner"/>Loading alerts...</div>;

  const total = lowStock.length + expiring.length;

  return (
    <>
      <div className="page-header">
        <h2>Alerts &amp; Warnings</h2>
        <p>{total === 0 ? '✅ Everything looks good! No issues to report.' : `${total} item${total>1?'s':''} need your attention.`}</p>
      </div>

      <div className="split-grid">
        {/* Low Stock */}
        <div>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:14 }}>
            <div>
              <h3 style={{ fontSize:'1rem', fontWeight:700 }}>⚠️ Low Stock</h3>
              <p style={{ fontSize:'.78rem', color:'var(--t3)' }}>At or below minimum stock level</p>
            </div>
            <span style={{ background:'var(--red-tint)', color:'var(--red)', border:'1px solid rgba(239,68,68,.25)',
              borderRadius:20, padding:'3px 12px', fontSize:'.75rem', fontWeight:700 }}>
              {lowStock.length} item{lowStock.length!==1?'s':''}
            </span>
          </div>
          <div className="alert-list">
            {lowStock.length === 0 ? (
              <div className="empty-state" style={{padding:'32px 0'}}>
                <div className="empty-icon">✅</div>
                <h3>All stocked up</h3>
                <p>No items are low on stock right now.</p>
              </div>
            ) : lowStock.map(item => (
              <div className="alert-item low" key={item._id}>
                <div>
                  <div className="a-name">{item.name}</div>
                  <div className="a-meta">{item.category} · {item.quantity} {item.unit} remaining</div>
                </div>
                <div style={{ display:'flex', flexDirection:'column', alignItems:'flex-end', gap:6 }}>
                  <span style={{ fontSize:'.72rem', fontWeight:700, color:'var(--red)', background:'var(--red-tint)',
                    border:'1px solid rgba(239,68,68,.25)', borderRadius:20, padding:'3px 10px' }}>
                    Min: {item.minStock} {item.unit}
                  </span>
                  <Link to="/shopping-list" style={{ fontSize:'.72rem', color:'var(--g1)' }}>Add to list →</Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Expiring soon */}
        <div>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:14 }}>
            <div>
              <h3 style={{ fontSize:'1rem', fontWeight:700 }}>⏰ Expiring Soon</h3>
              <p style={{ fontSize:'.78rem', color:'var(--t3)' }}>Expiring within the next 7 days</p>
            </div>
            <span style={{ background:'var(--amber-tint)', color:'var(--amber)', border:'1px solid rgba(245,158,11,.25)',
              borderRadius:20, padding:'3px 12px', fontSize:'.75rem', fontWeight:700 }}>
              {expiring.length} item{expiring.length!==1?'s':''}
            </span>
          </div>
          <div className="alert-list">
            {expiring.length === 0 ? (
              <div className="empty-state" style={{padding:'32px 0'}}>
                <div className="empty-icon">✅</div>
                <h3>All good</h3>
                <p>Nothing expiring in the next 7 days.</p>
              </div>
            ) : expiring.map(item => {
              const dl = daysLeft(item.expiryDate);
              return (
                <div className="alert-item exp" key={item._id}>
                  <div>
                    <div className="a-name">{item.name}</div>
                    <div className="a-meta">{item.category} · {new Date(item.expiryDate).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'})}</div>
                  </div>
                  <span style={{ fontSize:'.72rem', fontWeight:700,
                    color: dl < 0 ? 'var(--red)' : 'var(--amber)',
                    background: dl < 0 ? 'var(--red-tint)' : 'var(--amber-tint)',
                    border: `1px solid ${dl < 0 ? 'rgba(239,68,68,.25)' : 'rgba(245,158,11,.25)'}`,
                    borderRadius:20, padding:'3px 10px' }}>
                    {dl < 0 ? '✕ Expired' : `${dl}d left`}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
