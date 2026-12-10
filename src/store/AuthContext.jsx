import React, { createContext, useContext, useState } from 'react';
import { useStore } from './StoreContext.jsx';

const KEY = 'bakery_session_v1';
const AuthCtx = createContext(null);

// Simple hash so passwords are not stored in plain text. For production use bcrypt on a server.
export async function hashPassword(pw) {
  const data = new TextEncoder().encode(pw);
  const buf = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
}

// Demo accounts (password for all is "bakery123")
export const DEMO_PASSWORD = 'bakery123';

export function AuthProvider({ children }) {
  const { db, dispatch } = useStore();
  const [user, setUser] = useState(() => {
    try { return JSON.parse(sessionStorage.getItem(KEY)) || null; } catch { return null; }
  });

  const login = async (username, password) => {
    const found = db.users.find((u) => u.username === username.trim().toLowerCase());
    if (!found) throw new Error('Invalid username or password.');
    const hash = await hashPassword(password);
    // Demo users are seeded without hash; accept the demo password for them.
    const ok = found.passwordHash ? found.passwordHash === hash : password === DEMO_PASSWORD;
    if (!ok) throw new Error('Invalid username or password.');
    const session = { id: found.id, name: found.name, username: found.username, role: found.role };
    sessionStorage.setItem(KEY, JSON.stringify(session));
    setUser(session);
    return session;
  };

  const logout = () => {
    sessionStorage.removeItem(KEY);
    setUser(null);
  };

  const updateUsers = (users) => dispatch('SET_USERS', { users });

  return (
    <AuthCtx.Provider value={{ user, login, logout, updateUsers }}>
      {children}
    </AuthCtx.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthCtx);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}