import React from 'react';
import { Card, Empty } from '../components/ui.jsx';

// Placeholder: the full POS module (barcode search, cart, discount, tax,
// payment method, receipt printing, stock deduction) will replace this file next.
export default function POS() {
  return (
    <div>
      <div className="page-head">
        <div>
          <h1>Sales / POS</h1>
          <div className="muted">Point of sale for cashiers</div>
        </div>
      </div>
      <Card title="Point of sale">
        <Empty>The POS interface is being built. The route and permissions are already in place.</Empty>
      </Card>
    </div>
  );
}