import React from 'react';
import { Card, Empty } from '../components/ui.jsx';

// Placeholder: the full Inventory module (ingredients, purchases,
// stock adjustments, movement history, expiry tracking) will replace this file next.
export default function Inventory() {
  return (
    <div>
      <div className="page-head">
        <div>
          <h1>Inventory</h1>
          <div className="muted">Raw materials, purchases and stock adjustments</div>
        </div>
      </div>
      <Card title="Inventory management">
        <Empty>This module is being built. The route and permissions are already in place.</Empty>
      </Card>
    </div>
  );
}