import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Login from './pages/Login.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Products from './pages/Products.jsx';
import POS from './pages/POS.jsx';
import Inventory from './pages/Inventory.jsx';
import Production from './pages/Production.jsx';
import Customers from './pages/Customers.jsx';
import Suppliers from './pages/Suppliers.jsx';
import Expenses from './pages/Expenses.jsx';
import Employees from './pages/Employees.jsx';
import Reports from './pages/Reports.jsx';
import Settings from './pages/Settings.jsx';
import { useAuth } from './store/AuthContext.jsx';
import { canAccess } from './lib/permissions.js';

function Protected({ module, children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (module && !canAccess(user.role, module)) return <Navigate to="/" replace />;
  return children;
}

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route element={<Layout />}>
          <Route path="/" element={<Protected module="dashboard"><Dashboard /></Protected>} />
          <Route path="/pos" element={<Protected module="pos"><POS /></Protected>} />
          <Route path="/products" element={<Protected module="products"><Products /></Protected>} />
          <Route path="/inventory" element={<Protected module="inventory"><Inventory /></Protected>} />
          <Route path="/production" element={<Protected module="production"><Production /></Protected>} />
          <Route path="/customers" element={<Protected module="customers"><Customers /></Protected>} />
          <Route path="/suppliers" element={<Protected module="suppliers"><Suppliers /></Protected>} />
          <Route path="/expenses" element={<Protected module="expenses"><Expenses /></Protected>} />
          <Route path="/employees" element={<Protected module="employees"><Employees /></Protected>} />
          <Route path="/reports" element={<Protected module="reports"><Reports /></Protected>} />
          <Route path="/settings" element={<Protected module="settings"><Settings /></Protected>} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  );
}