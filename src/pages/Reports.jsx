import React from 'react';
import { Card, Empty } from '../components/ui.jsx';

// Placeholder: the full Reports module (sales, profit and loss, inventory,
// purchases, expenses, salaries, CSV and PDF export) will replace this file next.
export default function Reports() {
  return (
    <div>
      <div className="page-head">
        <div>
          <h1>Reports & Analytics</h1>
          <div className="muted">Sales, profit and loss, and exports</div>
        </div>
      </div>
      <Card title="Reports">
        <Empty>Reports are being built. The route and permissions are already in place.</Empty>
      </Card>
    </div>
  );
}