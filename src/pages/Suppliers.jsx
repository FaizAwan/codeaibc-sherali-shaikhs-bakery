import React from 'react';
import { Card, Empty } from '../components/ui.jsx';

// Placeholder: the full Suppliers module (contacts, purchase orders,
// supplier payments, balances) will replace this file next.
export default function Suppliers() {
  return (
    <div>
      <div className="page-head">
        <div>
          <h1>Suppliers</h1>
          <div className="muted">Suppliers, purchase orders and payments</div>
        </div>
      </div>
      <Card title="Supplier management">
        <Empty>This module is being built. The route and permissions are already in place.</Empty>
      </Card>
    </div>
  );
}