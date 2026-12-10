import React from 'react';
import { Card, Empty } from '../components/ui.jsx';

// Placeholder: the full Expenses module (daily expenses, categories,
// monthly reports) will replace this file next.
export default function Expenses() {
  return (
    <div>
      <div className="page-head">
        <div>
          <h1>Expenses</h1>
          <div className="muted">Rent, utilities, salaries and other costs</div>
        </div>
      </div>
      <Card title="Expense management">
        <Empty>This module is being built. The route and permissions are already in place.</Empty>
      </Card>
    </div>
  );
}