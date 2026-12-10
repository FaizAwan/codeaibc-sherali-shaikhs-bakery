import React from 'react';
import { Card, Empty } from '../components/ui.jsx';

// Placeholder: the full Production module (recipes, batches, production costs,
// waste tracking) will replace this file next.
export default function Production() {
  return (
    <div>
      <div className="page-head">
        <div>
          <h1>Production</h1>
          <div className="muted">Recipes, production batches and waste</div>
        </div>
      </div>
      <Card title="Production management">
        <Empty>This module is being built. The route and permissions are already in place.</Empty>
      </Card>
    </div>
  );
}