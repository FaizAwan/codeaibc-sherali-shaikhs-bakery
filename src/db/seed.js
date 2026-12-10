// Realistic sample data. This acts as the initial "database" for the app.
import { daysFromNow, dateStr } from '../lib/format.js';

const daysAgo = (n) => {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString();
};

export function buildSeed() {
  const ingredients = [
    { id: 'ing_flour', name: 'Flour', unit: 'kg', stock: 120, reorderLevel: 30, unitCost: 140, expiry: daysFromNow(90) },
    { id: 'ing_sugar', name: 'Sugar', unit: 'kg', stock: 60, reorderLevel: 20, unitCost: 160, expiry: daysFromNow(180) },
    { id: 'ing_butter', name: 'Butter', unit: 'kg', stock: 14, reorderLevel: 15, unitCost: 900, expiry: daysFromNow(25) },
    { id: 'ing_milk', name: 'Milk', unit: 'L', stock: 40, reorderLevel: 15, unitCost: 210, expiry: daysFromNow(6) },
    { id: 'ing_eggs', name: 'Eggs', unit: 'pcs', stock: 300, reorderLevel: 120, unitCost: 32, expiry: daysFromNow(20) },
    { id: 'ing_choc', name: 'Chocolate', unit: 'kg', stock: 9, reorderLevel: 8, unitCost: 1400, expiry: daysFromNow(120) },
    { id: 'ing_yeast', name: 'Yeast', unit: 'kg', stock: 4, reorderLevel: 2, unitCost: 1100, expiry: daysFromNow(60) },
    { id: 'ing_cream', name: 'Cream', unit: 'L', stock: 12, reorderLevel: 6, unitCost: 650, expiry: daysFromNow(10) },
  ];

  const products = [
    { id: 'p1', name: 'Chocolate Truffle Cake', category: 'Cakes', description: 'Rich dark chocolate sponge with truffle ganache.', image: '', sku: 'CAK-001', barcode: '8901000000011', purchasePrice: 900, sellingPrice: 1800, quantity: 12, reorderLevel: 5, expiry: daysFromNow(4) },
    { id: 'p2', name: 'Vanilla Sponge Cake', category: 'Cakes', description: 'Light vanilla sponge with buttercream.', image: '', sku: 'CAK-002', barcode: '8901000000028', purchasePrice: 600, sellingPrice: 1200, quantity: 4, reorderLevel: 5, expiry: daysFromNow(3) },
    { id: 'p3', name: 'Whole Wheat Bread', category: 'Bread', description: 'Healthy whole wheat loaf.', image: '', sku: 'BRD-001', barcode: '8901000000035', purchasePrice: 90, sellingPrice: 180, quantity: 45, reorderLevel: 20, expiry: daysFromNow(2) },
    { id: 'p4', name: 'Milk Bread Loaf', category: 'Bread', description: 'Soft milk bread loaf.', image: '', sku: 'BRD-002', barcode: '8901000000042', purchasePrice: 80, sellingPrice: 160, quantity: 30, reorderLevel: 15, expiry: daysFromNow(2) },
    { id: 'p5', name: 'Butter Croissant', category: 'Pastries', description: 'Flaky all-butter croissant.', image: '', sku: 'PAS-001', barcode: '8901000000059', purchasePrice: 70, sellingPrice: 150, quantity: 25, reorderLevel: 10, expiry: daysFromNow(1) },
    { id: 'p6', name: 'Chicken Puff', category: 'Pastries', description: 'Crispy puff with chicken filling.', image: '', sku: 'PAS-002', barcode: '8901000000066', purchasePrice: 60, sellingPrice: 120, quantity: 8, reorderLevel: 10, expiry: daysFromNow(1) },
    { id: 'p7', name: 'Chocolate Chip Cookies', category: 'Cookies', description: 'Crunchy cookies with chocolate chunks.', image: '', sku: 'COK-001', barcode: '8901000000073', purchasePrice: 40, sellingPrice: 90, quantity: 80, reorderLevel: 25, expiry: daysFromNow(30) },
    { id: 'p8', name: 'Butter Biscuits', category: 'Biscuits', description: 'Classic butter biscuits.', image: '', sku: 'BIS-001', barcode: '8901000000080', purchasePrice: 120, sellingPrice: 240, quantity: 50, reorderLevel: 15, expiry: daysFromNow(60) },
    { id: 'p9', name: 'Gulab Jamun Box', category: 'Sweets', description: 'Box of 6 syrupy gulab jamun.', image: '', sku: 'SWT-001', barcode: '8901000000097', purchasePrice: 200, sellingPrice: 400, quantity: 6, reorderLevel: 8, expiry: daysFromNow(5) },
    { id: 'p10', name: 'Strawberry Muffin', category: 'Pastries', description: 'Moist muffin with strawberry bits.', image: '', sku: 'PAS-003', barcode: '8901000000103', purchasePrice: 55, sellingPrice: 110, quantity: 3, reorderLevel: 10, expiry: daysFromNow(2) },
  ];

  const recipes = [
    { id: 'r1', productId: 'p1', yieldQty: 10, ingredients: [{ ingredientId: 'ing_flour', qty: 1.5 }, { ingredientId: 'ing_sugar', qty: 1 }, { ingredientId: 'ing_eggs', qty: 12 }, { ingredientId: 'ing_choc', qty: 1 }, { ingredientId: 'ing_cream', qty: 1 }, { ingredientId: 'ing_butter', qty: 0.5 }] },
    { id: 'r2', productId: 'p3', yieldQty: 20, ingredients: [{ ingredientId: 'ing_flour', qty: 4 }, { ingredientId: 'ing_yeast', qty: 0.1 }, { ingredientId: 'ing_milk', qty: 2 }, { ingredientId: 'ing_sugar', qty: 0.3 }] },
    { id: 'r3', productId: 'p5', yieldQty: 20, ingredients: [{ ingredientId: 'ing_flour', qty: 2 }, { ingredientId: 'ing_butter', qty: 1.5 }, { ingredientId: 'ing_milk', qty: 0.5 }, { ingredientId: 'ing_eggs', qty: 4 }] },
    { id: 'r4', productId: 'p7', yieldQty: 50, ingredients: [{ ingredientId: 'ing_flour', qty: 1.5 }, { ingredientId: 'ing_butter', qty: 0.8 }, { ingredientId: 'ing_sugar', qty: 1 }, { ingredientId: 'ing_choc', qty: 0.5 }, { ingredientId: 'ing_eggs', qty: 6 }] },
  ];

  const customers = [
    { id: 'c1', name: 'Ayesha Khan', phone: '0300-1112233', email: 'ayesha@mail.com', address: 'DHA Phase 5, Lahore', loyaltyPoints: 320, balance: 0 },
    { id: 'c2', name: 'Bilal Ahmed', phone: '0321-4455667', email: 'bilal@mail.com', address: 'Gulberg III, Lahore', loyaltyPoints: 120, balance: 1500 },
    { id: 'c3', name: 'Sara Malik', phone: '0333-7788990', email: 'sara@mail.com', address: 'Johar Town, Lahore', loyaltyPoints: 540, balance: 0 },
    { id: 'c4', name: 'Hamza Office Canteen', phone: '0345-1230987', email: 'canteen@corp.pk', address: 'Model Town, Lahore', loyaltyPoints: 80, balance: 4800 },
  ];

  const suppliers = [
    { id: 's1', name: 'Metro Flour Mills', contact: 'Imran Shah', phone: '0300-5550001', email: 'sales@metroflour.pk', address: 'Sheikhupura Road', balance: 8400 },
    { id: 's2', name: 'Fresh Dairy Co.', contact: 'Nadia Iqbal', phone: '0311-5550002', email: 'orders@freshdairy.pk', address: 'Raiwind Road', balance: 0 },
    { id: 's3', name: 'Sweet Source Traders', contact: 'Farhan Ali', phone: '0333-5550003', email: 'info@sweetsource.pk', address: 'Liberty Market', balance: 3200 },
  ];

  const purchases = [
    { id: 'po1', supplierId: 's1', date: daysAgo(6), items: [{ ingredientId: 'ing_flour', qty: 100, unitCost: 140 }], total: 14000, paid: 14000 },
    { id: 'po2', supplierId: 's3', date: daysAgo(4), items: [{ ingredientId: 'ing_choc', qty: 6, unitCost: 1400 }, { ingredientId: 'ing_sugar', qty: 40, unitCost: 160 }], total: 14800, paid: 11600 },
    { id: 'po3', supplierId: 's2', date: daysAgo(2), items: [{ ingredientId: 'ing_butter', qty: 10, unitCost: 900 }, { ingredientId: 'ing_milk', qty: 30, unitCost: 210 }], total: 15300, paid: 15300 },
  ];

  const products2 = products;
  const sales = [];
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  for (let i = 0; i < 60; i++) {
    const days = Math.floor(Math.random() * 45);
    const itemCount = 1 + Math.floor(Math.random() * 3);
    const items = [];
    for (let k = 0; k < itemCount; k++) {
      const p = pick(products2);
      const qty = 1 + Math.floor(Math.random() * 4);
      items.push({ productId: p.id, name: p.name, qty, price: p.sellingPrice, cost: p.purchasePrice });
    }
    const subtotal = items.reduce((s, it) => s + it.qty * it.price, 0);
    const discount = Math.random() < 0.2 ? Math.round(subtotal * 0.05) : 0;
    const taxRate = 0;
    const tax = Math.round((subtotal - discount) * taxRate);
    const total = subtotal - discount + tax;
    const customer = Math.random() < 0.6 ? pick(customers) : null;
    sales.push({
      id: `INV-${1000 + i}`,
      date: daysAgo(days),
      items,
      subtotal,
      discount,
      tax,
      total,
      paymentMethod: pick(['Cash', 'Card', 'Bank Transfer']),
      customerId: customer ? customer.id : null,
      cashier: 'Cashier One',
    });
  }
  sales.sort((a, b) => new Date(b.date) - new Date(a.date));

  const expenses = [
    { id: 'e1', date: daysAgo(1), category: 'Rent', description: 'Monthly shop rent', amount: 85000 },
    { id: 'e2', date: daysAgo(2), category: 'Electricity', description: 'Electricity bill', amount: 18500 },
    { id: 'e3', date: daysAgo(3), category: 'Packaging', description: 'Boxes and bags', amount: 6200 },
    { id: 'e4', date: daysAgo(5), category: 'Transportation', description: 'Delivery fuel', amount: 3400 },
    { id: 'e5', date: daysAgo(9), category: 'Maintenance', description: 'Oven repair', amount: 7800 },
    { id: 'e6', date: daysAgo(15), category: 'Salaries', description: 'Staff salaries', amount: 120000 },
    { id: 'e7', date: daysAgo(20), category: 'Packaging', description: 'Cake boards', amount: 4100 },
  ];

  const employees = [
    { id: 'emp1', name: 'Asif Rehman', role: 'Head Baker', phone: '0300-2223334', salary: 65000, joinDate: '2022-03-01' },
    { id: 'emp2', name: 'Maryam Noor', role: 'Cashier', phone: '0321-2223335', salary: 38000, joinDate: '2023-01-15' },
    { id: 'emp3', name: 'Tariq Jamil', role: 'Pastry Chef', phone: '0333-2223336', salary: 55000, joinDate: '2022-08-10' },
    { id: 'emp4', name: 'Zainab Fatima', role: 'Inventory Staff', phone: '0345-2223337', salary: 42000, joinDate: '2023-06-01' },
  ];

  const attendance = [];
  for (let d = 0; d < 5; d++) {
    employees.forEach((e) => {
      attendance.push({ id: `att_${e.id}_${d}`, employeeId: e.id, date: dateStr(new Date(Date.now() - d * 86400000)), status: d === 2 && e.id === 'emp4' ? 'Absent' : 'Present' });
    });
  }

  const leaves = [
    { id: 'lv1', employeeId: 'emp2', from: daysFromNow(3), to: daysFromNow(4), type: 'Casual', status: 'Pending', reason: 'Family event' },
    { id: 'lv2', employeeId: 'emp3', from: daysFromNow(-10), to: daysFromNow(-9), type: 'Sick', status: 'Approved', reason: 'Fever' },
  ];

  const payroll = [
    { id: 'pay1', employeeId: 'emp1', month: dateStr(new Date()).slice(0, 7), basic: 65000, bonus: 3000, deductions: 1000, net: 67000, paid: true },
    { id: 'pay2', employeeId: 'emp2', month: dateStr(new Date()).slice(0, 7), basic: 38000, bonus: 0, deductions: 0, net: 38000, paid: true },
  ];

  const productions = [
    { id: 'pr1', date: daysAgo(1), recipeId: 'r2', productId: 'p3', plannedQty: 20, producedQty: 19, wastedQty: 1, cost: 3100, status: 'Completed' },
    { id: 'pr2', date: daysAgo(0), recipeId: 'r3', productId: 'p5', plannedQty: 20, producedQty: 20, wastedQty: 0, cost: 2600, status: 'Completed' },
  ];

  const orders = [
    { id: 'ord1', customerId: 'c4', product: 'Chocolate Truffle Cake', qty: 4, date: daysFromNow(2), notes: 'Office party, 4 cakes', type: 'bulk', status: 'Pending', advance: 2000, total: 7200 },
    { id: 'ord2', customerId: 'c1', product: 'Custom 2-tier birthday cake', qty: 1, date: daysFromNow(5), notes: 'Name: Hira, fondant flowers', type: 'cake', status: 'Confirmed', advance: 1500, total: 4500 },
  ];

  const stockAdjustments = [
    { id: 'adj1', date: daysAgo(1), itemType: 'product', itemId: 'p10', qty: -2, reason: 'Expired / damaged' },
    { id: 'adj2', date: daysAgo(3), itemType: 'ingredient', itemId: 'ing_milk', qty: -3, reason: 'Spillage' },
  ];

  return {
    users: [
      { id: 'u1', name: 'Admin User', username: 'admin', passwordHash: '', role: 'admin' },
      { id: 'u2', name: 'Store Manager', username: 'manager', passwordHash: '', role: 'manager' },
      { id: 'u3', name: 'Cashier One', username: 'cashier', passwordHash: '', role: 'cashier' },
      { id: 'u4', name: 'Inventory Staff', username: 'inventory', passwordHash: '', role: 'inventory' },
    ],
    settings: {
      bakeryName: 'Golden Crust Bakery',
      logo: '',
      address: '12 Main Boulevard, Gulberg, Lahore',
      phone: '+92 42 111 222 333',
      email: 'hello@goldencrust.pk',
      currency: 'PKR',
      taxRate: 0,
      receiptFooter: 'Thank you for choosing Golden Crust!',
      theme: 'light',
    },
    products, ingredients, recipes, customers, suppliers, purchases, sales, expenses,
    employees, attendance, leaves, payroll, productions, orders, stockAdjustments,
    stockMovements: [],
  };
}