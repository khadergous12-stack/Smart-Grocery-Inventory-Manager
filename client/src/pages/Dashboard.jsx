import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getSummaryApi } from '../services/api';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell } from 'recharts';

const COLORS = ['#22c55e','#3b82f6','#f59e0b','#a855f7','#ef4444','#06b6d4'];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background:'var(--surface2)', border:'1px solid var(--border2)', borderRadius:10, padding:'8px 14px', fontSize:'.82rem' }}>
      <div style={{color:'var(--t2)', marginBottom:2}}>{label}</div>
      <div style={{color:'var(--g1)', fontWeight:700}}>{payload[0].value} items</div>
    </div>
  );
};

export default function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getSummaryApi().then(({data}) => setSummary(data)).catch(() => setSummary(null)).finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="loading-screen">
      <div className="spinner" />
      Loading dashboard...
    </div>
  );
  if (!summary) return <div className="loading-screen">Could not load summary. Is the backend running?</div>;

  const stats = [
    { num: summary.totalItems,        label: 'Total Items',       sub: 'in inventory',      cls: 'c-green', emoji: '📦' },
    { num: summary.totalUnits,        label: 'Units in Stock',    sub: 'across all items',  cls: 'c-blue',  emoji: '🔢' },
    { num: summary.lowStockCount,     label: 'Low Stock',         sub: 'need restocking',   cls: 'c-red',   emoji: '⚠️' },
    { num: summary.expiringSoonCount, label: 'Expiring Soon',     sub: 'within 7 days',     cls: 'c-amber', emoji: '⏰' },
  ];

  return (
    <>
      <div className="stat-grid">
        {stats.map((s, i) => (
          <div key={i} className={`stat-card ${s.cls}`} style={{ animationDelay: `${i*60}ms` }}>
            <span className="stat-icon-emoji">{s.emoji}</span>
            <div className="stat-num">{s.num}</div>
            <div className="stat-label">{s.label}</div>
            <div className="stat-sub">{s.sub}</div>
          </div>
        ))}
      </div>

      <div className="dash-grid">
        <div className="chart-card">
          <h3>📊 Inventory by Category</h3>
          {summary.categoryData.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📦</div>
              <h3>No items yet</h3>
              <p>Add some grocery items to see your breakdown.</p>
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={summary.categoryData} barCategoryGap="35%">
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="category" tick={{ fill:'#8b949e', fontSize:12 }} axisLine={false} tickLine={false} />
                <YAxis allowDecimals={false} tick={{ fill:'#8b949e', fontSize:11 }} axisLine={false} tickLine={false} width={24} />
                <Tooltip content={<CustomTooltip />} cursor={{ fill:'rgba(255,255,255,0.03)' }} />
                <Bar dataKey="count" radius={[6,6,0,0]} maxBarSize={48}>
                  {summary.categoryData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>

        <div style={{ display:'flex', flexDirection:'column', gap:20 }}>
          <div className="chart-card">
            <h3>⚡ Quick Actions</h3>
            <div className="quick-actions">
              <Link to="/add" className="quick-action primary">
                <span className="qa-icon">➕</span>
                <span>Add Item</span>
              </Link>
              <Link to="/inventory" className="quick-action">
                <span className="qa-icon">📦</span>
                <span>Inventory</span>
              </Link>
              <Link to="/alerts" className="quick-action">
                <span className="qa-icon">🔔</span>
                <span>View Alerts</span>
              </Link>
              <Link to="/shopping-list" className="quick-action">
                <span className="qa-icon">🛒</span>
                <span>Shopping List</span>
              </Link>
            </div>
          </div>

          {summary.lowStockCount > 0 && (
            <div style={{ background:'var(--red-tint)', border:'1px solid rgba(239,68,68,.25)', borderRadius:'var(--radius)', padding:'16px 18px' }}>
              <div style={{ fontWeight:700, color:'var(--red)', marginBottom:4 }}>⚠️ {summary.lowStockCount} item{summary.lowStockCount>1?'s':''} low on stock</div>
              <div style={{ fontSize:'.8rem', color:'var(--t3)', marginBottom:10 }}>These items are at or below minimum level.</div>
              <Link to="/shopping-list" className="btn btn-danger btn-sm">Generate Shopping List →</Link>
            </div>
          )}
          {summary.expiringSoonCount > 0 && (
            <div style={{ background:'var(--amber-tint)', border:'1px solid rgba(245,158,11,.25)', borderRadius:'var(--radius)', padding:'16px 18px' }}>
              <div style={{ fontWeight:700, color:'var(--amber)', marginBottom:4 }}>⏰ {summary.expiringSoonCount} item{summary.expiringSoonCount>1?'s':''} expiring soon</div>
              <div style={{ fontSize:'.8rem', color:'var(--t3)', marginBottom:10 }}>Use or restock before they expire.</div>
              <Link to="/alerts" className="btn btn-amber btn-sm">View Expiry Alerts →</Link>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
