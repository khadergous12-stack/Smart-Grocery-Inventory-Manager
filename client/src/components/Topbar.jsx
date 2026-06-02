import { useLocation } from 'react-router-dom';

const SUBTITLES = {
  '/':              'Overview of your pantry',
  '/inventory':     'Manage all grocery items',
  '/add':           'Add a new product to stock',
  '/alerts':        'Low stock & expiry warnings',
  '/shopping-list': 'Auto-generated restock list',
};

export default function Topbar({ title }) {
  const { pathname } = useLocation();
  const sub = SUBTITLES[pathname] || '';
  const today = new Date().toLocaleDateString('en-IN', { weekday:'long', day:'numeric', month:'long' });

  return (
    <header className="topbar">
      <div>
        <div className="topbar-title">{title}</div>
        {sub && <div style={{ fontSize: '.78rem', color: 'var(--t3)', marginTop: 2 }}>{sub}</div>}
      </div>
      <div className="topbar-right">
        <span style={{ fontSize: '.78rem', color: 'var(--t3)' }}>{today}</span>
        <span className="topbar-badge">● Live</span>
      </div>
    </header>
  );
}
