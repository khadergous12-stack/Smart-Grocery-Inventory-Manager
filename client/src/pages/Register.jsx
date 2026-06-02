import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name:'', email:'', password:'' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const change = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError(''); setLoading(true);
    try { await register(form.name, form.email, form.password); navigate('/'); }
    catch (err) { setError(err.response?.data?.message || 'Registration failed'); }
    finally { setLoading(false); }
  };

  return (
    <div className="auth-bg">
      <div className="auth-card">
        <div className="auth-logo">🛒</div>
        <h1>Create account</h1>
        <p className="auth-sub">Start tracking groceries and managing your pantry in minutes.</p>

        {error && <div className="error-box">{error}</div>}

        <form onSubmit={submit}>
          <div className="field">
            <label>Full Name</label>
            <input name="name" value={form.name} onChange={change} required placeholder="Your Name" />
          </div>
          <div className="field">
            <label>Email Address</label>
            <input name="email" type="email" value={form.email} onChange={change} required placeholder="you@example.com" />
          </div>
          <div className="field">
            <label>Password (min 6 characters)</label>
            <input name="password" type="password" value={form.password} onChange={change} required placeholder="••••••••" />
          </div>
          <button className="btn btn-primary btn-lg" style={{width:'100%', marginTop:8}} disabled={loading}>
            {loading ? 'Creating account...' : 'Create Account →'}
          </button>
        </form>

        <p className="auth-switch">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
