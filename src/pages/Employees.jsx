import React from 'react';
import { Card, Empty } from '../components/ui.jsx';

// Placeholder: the full Employees module (profiles, attendance, leave,
// payroll) will replace this file next.
export default function Employees() {
  return (
    <div>
      <div className="page-head">
        <div>
          <h1>Employees</h1>
          <div className="muted">Staff profiles, attendance, leave and payroll</div>
        </div>
      </div>
      <Card title="Employee management">
        <Empty>This module is being built. The route and permissions are already in place.</Empty>
      </Card>
    </div>
  );
}