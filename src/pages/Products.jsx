import React from 'react';
import { Card, Empty } from '../components/ui.jsx';

// Placeholder: the full Products module (CRUD, search, category filter,
// low-stock and expiry alerts) will replace this file next.
export default function Products() {
  return (
    <div>
      <div className="page-head">
        <div>
          <h1>Products</h1>
          <div className="muted">Manage bakery products, prices and stock</div>
        </div>
      </div>
      <Card title="Product management">
        <Empty>This module is being built. The route and permissions are already in place.</Empty>
      </Card>
    </div>
  );
}