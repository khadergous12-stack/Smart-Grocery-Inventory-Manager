import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const NAV = [
  { to: '/',              icon: '⬛', label: 'Dashboard',     end: true },
  { to: '/inventory',     icon: '📦', label: 'Inventory' },
  { to: '/add',           icon: '➕', label: 'Add Item' },
  { to: '/alerts',        icon: '🔔', label: 'Alerts' },
  { to: '/shopping-list', icon: '🛒', label: 'Shopping List' },
];

// Replace plain square with styled icon
const ICONS = {
  '/': '▪',
  '/inventory': '📦',
  '/add': '✚',
  '/alerts': '🔔',
  '/shopping-list': '🛒',
};

export default function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const initials = user?.name
    ? user.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0,2)
    : 'U';

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="logo-mark">🛒</div>
        <h1>GrocerySmart</h1>
        <p>Pantry & Inventory</p>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-section">Main Menu</div>
        {NAV.map(({ to, icon, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
          >
            <span className="icon">{icon}</span>
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="user-chip">
          <div className="avatar">{initials}</div>
          <div>
            <div className="uname">{user?.name}</div>
            <div className="uemail">{user?.email}</div>
          </div>
        </div>
        <button className="logout-btn" onClick={() => { logout(); navigate('/login'); }}>
          Sign out
        </button>
      </div>
    </aside>
  );
}
