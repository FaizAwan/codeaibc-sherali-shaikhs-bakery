import React from 'react';
import { Card, Empty } from '../components/ui.jsx';

// Placeholder: the full Settings module (bakery profile, currency and tax,
// receipt customization, user management, backup and restore) will replace this file next.
export default function Settings() {
  return (
    <div>
      <div className="page-head">
        <div>
          <h1>Settings</h1>
          <div className="muted">Bakery profile, tax, receipts and users</div>
        </div>
      </div>
      <Card title="Settings">
        <Empty>Settings are being built. The route and permissions are already in place.</Empty>
      </Card>
    </div>
  );
}