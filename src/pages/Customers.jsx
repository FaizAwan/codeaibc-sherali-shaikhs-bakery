import React from 'react';
import { Card, Empty } from '../components/ui.jsx';

// Placeholder: the full Customers module (CRUD, purchase history, balances,
// loyalty points, bulk and cake orders) will replace this file next.
export default function Customers() {
  return (
    <div>
      <div className="page-head">
        <div>
          <h1>Customers</h1>
          <div className="muted">Customer records, loyalty and special orders</div>
        </div>
      </div>
      <Card title="Customer management">
        <Empty>This module is being built. The route and permissions are already in place.</Empty>
      </Card>
    </div>
  );
}