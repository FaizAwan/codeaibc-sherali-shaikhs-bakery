import React, { useEffect, useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../store/AuthContext.jsx';
import { useStore } from '../store/StoreContext.jsx';
import { allowedModules } from '../lib/permissions.js';

const NAV = [
  { key: 'dashboard', to: '/', label: 'Dashboard', icon: '📊' },
  { key: 'pos', to: '/pos', label: 'Sales / POS', icon: '🧾' },
  { key: 'products', to: '/products', label: 'Products', icon: '🥐' },
  { key: 'inventory', to: '/inventory', label: 'Inventory', icon: '📦' },
  { key: 'production', to: '/production', label: 'Production', icon: '🍳' },
  { key: 'customers', to: '/customers', label: 'Customers', icon: '👥' },
  { key: 'suppliers', to: '/suppliers', label: 'Suppliers', icon: '🚚' },
  { key: 'expenses', to: '/expenses', label: 'Expenses', icon: '💸' },
  { key: 'employees', to: '/employees', label: 'Employees', icon: '🧑‍🍳' },
  { key: 'reports', to: '/reports', label: 'Reports', icon: '📈' },
  { key: 'settings', to: '/settings', label: 'Settings', icon: '⚙️' },
];

export default function Layout() {
  const { user, logout } = useAuth();
  const { db, dispatch } = useStore();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const allowed = allowedModules(user.role);
  const theme = db.settings.theme || 'light';

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => dispatch('SET_SETTINGS', { theme: theme === 'light' ? 'dark' : 'light' });

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="app-shell">
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <div className="brand">
          <div className="brand-logo">
            {db.settings.logo ? <img src={db.settings.logo} alt="logo" /> : '🥖'}
          </div>
          <span>{db.settings.bakeryName}</span>
        </div>
        <nav className="nav" onClick={() => setOpen(false)}>
          {NAV.filter((n) => allowed.includes(n.key)).map((n) => (
            <NavLink key={n.key} to={n.to} end={n.to === '/'} className={({ isActive }) => (isActive ? 'active' : '')}>
              <span className="ico">{n.icon}</span>
              {n.label}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-foot">
          <div>{user.name}</div>
          <div className="muted" style={{ color: 'inherit', opacity: 0.7 }}>{user.role}</div>
          <button className="btn small" style={{ marginTop: 8 }} onClick={handleLogout}>Log out</button>
        </div>
      </aside>

      <div className="main">
        <header className="topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Menu">☰</button>
            <strong>{db.settings.bakeryName}</strong>
          </div>
          <button className="btn small" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
          </button>
        </header>
        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}