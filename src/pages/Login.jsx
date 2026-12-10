import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth, DEMO_PASSWORD } from '../store/AuthContext.jsx';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    if (!username.trim()) return setError('Username is required.');
    if (password.length < 6) return setError('Password must be at least 6 characters.');
    setBusy(true);
    try {
      await login(username, password);
      navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const quick = (u) => { setUsername(u); setPassword(DEMO_PASSWORD); };

  return (
    <div className="login-wrap">
      <div className="card login-card">
        <div style={{ textAlign: 'center', fontSize: 40 }}>🥖</div>
        <h1 style={{ textAlign: 'center' }}>Golden Crust Bakery</h1>
        <p className="muted" style={{ textAlign: 'center', marginTop: 0 }}>Sign in to manage your bakery</p>
        <form onSubmit={submit} noValidate>
          <div className="field">
            <label htmlFor="u">Username</label>
            <input id="u" value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username" />
          </div>
          <div className="field">
            <label htmlFor="p">Password</label>
            <input id="p" type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" />
          </div>
          {error && <div className="err" style={{ color: 'var(--danger)', marginBottom: 10 }}>{error}</div>}
          <button className="btn primary" style={{ width: '100%', justifyContent: 'center' }} disabled={busy}>
            {busy ? 'Signing in…' : 'Sign in'}
          </button>
        </form>
        <div className="section-gap">
          <div className="muted" style={{ fontSize: 13 }}>Demo accounts (password: <b>{DEMO_PASSWORD}</b>)</div>
          <div className="demo-list">
            {['admin', 'manager', 'cashier', 'inventory'].map((u) => (
              <button key={u} type="button" className="btn small" onClick={() => quick(u)}>{u}</button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}