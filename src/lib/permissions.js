// Role -> modules they may access. Admin has everything.
export const ROLES = ['admin', 'manager', 'cashier', 'inventory'];

const MATRIX = {
  admin: ['dashboard', 'pos', 'products', 'inventory', 'production', 'customers', 'suppliers', 'expenses', 'employees', 'reports', 'settings'],
  manager: ['dashboard', 'pos', 'products', 'inventory', 'production', 'customers', 'suppliers', 'expenses', 'employees', 'reports'],
  cashier: ['dashboard', 'pos', 'customers'],
  inventory: ['dashboard', 'products', 'inventory', 'production', 'suppliers'],
};

export function canAccess(role, module) {
  return (MATRIX[role] || []).includes(module);
}

export function allowedModules(role) {
  return MATRIX[role] || [];
}