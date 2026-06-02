import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext.jsx';
import Sidebar from './components/Sidebar.jsx';
import Topbar from './components/Topbar.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Inventory from './pages/Inventory.jsx';
import AddItem from './pages/AddItem.jsx';
import EditItem from './pages/EditItem.jsx';
import Alerts from './pages/Alerts.jsx';
import ShoppingList from './pages/ShoppingList.jsx';

function Private({ children, title }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return (
    <div className="app-shell">
      <Sidebar />
      <div className="main-content">
        <Topbar title={title} />
        <div className="page-body page-fade-in">{children}</div>
      </div>
    </div>
  );
}

export default function App() {
  const { user } = useAuth();
  return (
    <Routes>
      <Route path="/login"    element={user ? <Navigate to="/" /> : <Login />} />
      <Route path="/register" element={user ? <Navigate to="/" /> : <Register />} />
      <Route path="/"              element={<Private title="Dashboard"><Dashboard /></Private>} />
      <Route path="/inventory"     element={<Private title="Inventory"><Inventory /></Private>} />
      <Route path="/add"           element={<Private title="Add Item"><AddItem /></Private>} />
      <Route path="/edit/:id"      element={<Private title="Edit Item"><EditItem /></Private>} />
      <Route path="/alerts"        element={<Private title="Alerts"><Alerts /></Private>} />
      <Route path="/shopping-list" element={<Private title="Shopping List"><ShoppingList /></Private>} />
      <Route path="*"              element={<Navigate to="/" replace />} />
    </Routes>
  );
}
