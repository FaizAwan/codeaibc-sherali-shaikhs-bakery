import React, { useMemo } from 'react';
import { useStore } from '../store/StoreContext.jsx';
import { money, num, dateStr, todayStr, dateTime, daysFromNow } from '../lib/format.js';
import { Card, StatCard, BarChart, Empty, Badge } from '../components/ui.jsx';

export default function Dashboard() {
  const { db } = useStore();
  const today = todayStr();
  const monthKey = today.slice(0, 7);

  const stats = useMemo(() => {
    const todaySales = db.sales.filter((s) => dateStr(s.date) === today);
    const monthSales = db.sales.filter((s) => dateStr(s.date).startsWith(monthKey));
    const dailySales = todaySales.reduce((s, x) => s + x.total, 0);
    const monthlyRevenue = monthSales.reduce((s, x) => s + x.total, 0);
    const monthlyExpenses = db.expenses
      .filter((e) => dateStr(e.date).startsWith(monthKey))
      .reduce((s, e) => s + e.amount, 0);
    const monthlyCogs = monthSales.reduce((s, sale) => s + sale.items.reduce((c, it) => c + it.cost * it.qty, 0), 0);
    const netProfit = monthlyRevenue - monthlyExpenses - monthlyCogs;
    const lowStock = db.products.filter((p) => p.quantity <= p.reorderLevel);
    return { dailySales, monthlyRevenue, monthlyExpenses, netProfit, lowStock, monthSales };
  }, [db, today, monthKey]);

  const recentOrders = db.sales.slice(0, 6);

  const bestSellers = useMemo(() => {
    const map = {};
    db.sales.forEach((s) => s.items.forEach((it) => {
      map[it.productId] = map[it.productId] || { name: it.name, qty: 0, revenue: 0 };
      map[it.productId].qty += it.qty;
      map[it.productId].revenue += it.qty * it.price;
    }));
    return Object.values(map).sort((a, b) => b.qty - a.qty).slice(0, 5);
  }, [db.sales]);

  // Revenue last 7 days
  const weekData = useMemo(() => {
    const out = [];
    for (let i = 6; i >= 0; i--) {
      const d = dateStr(new Date(Date.now() - i * 86400000));
      const value = db.sales.filter((s) => dateStr(s.date) === d).reduce((s, x) => s + x.total, 0);
      out.push({ label: d.slice(5), value });
    }
    return out;
  }, [db.sales]);

  const expiring = db.products.filter((p) => p.expiry && p.expiry <= daysFromNow(3));

  return (
    <div>
      <div className="page-head">
        <div>
          <h1>Dashboard</h1>
          <div className="muted">Overview for {today}</div>
        </div>
      </div>

      <div className="grid grid-4">
        <StatCard icon="💰" label="Today's Sales" value={money(stats.dailySales)} />
        <StatCard icon="📅" label="Monthly Revenue" value={money(stats.monthlyRevenue)} />
        <StatCard icon="💸" label="Total Expenses (month)" value={money(stats.monthlyExpenses)} />
        <StatCard icon="📈" label="Net Profit (month)" value={money(stats.netProfit)} />
        <StatCard icon="🥐" label="Total Products" value={num(db.products.length)} />
        <StatCard icon="⚠️" label="Low-Stock Products" value={num(stats.lowStock.length)} warn={stats.lowStock.length > 0} />
        <StatCard icon="👥" label="Total Customers" value={num(db.customers.length)} />
        <StatCard icon="🧾" label="Total Orders" value={num(db.sales.length)} />
      </div>

      <div className="grid grid-2 section-gap">
        <Card title="Revenue — last 7 days">
          <BarChart data={weekData} format={money} />
        </Card>
        <Card title="Best-selling products">
          {bestSellers.length === 0 ? <Empty /> : (
            <div className="table-wrap">
              <table>
                <thead><tr><th>Product</th><th className="right">Units</th><th className="right">Revenue</th></tr></thead>
                <tbody>
                  {bestSellers.map((b) => (
                    <tr key={b.name}><td>{b.name}</td><td className="right">{num(b.qty)}</td><td className="right">{money(b.revenue)}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </div>

      <div className="grid grid-2 section-gap">
        <Card title="Recent orders">
          {recentOrders.length === 0 ? <Empty /> : (
            <div className="table-wrap">
              <table>
                <thead><tr><th>Invoice</th><th>Date</th><th>Method</th><th className="right">Total</th></tr></thead>
                <tbody>
                  {recentOrders.map((s) => (
                    <tr key={s.id}><td>{s.id}</td><td>{dateTime(s.date)}</td><td>{s.paymentMethod}</td><td className="right">{money(s.total)}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
        <Card title="Alerts">
          {stats.lowStock.length === 0 && expiring.length === 0 && <Empty>All products are healthy 🎉</Empty>}
          {stats.lowStock.map((p) => (
            <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0' }}>
              <span>{p.name}</span>
              <Badge tone="low">Low: {p.quantity} left</Badge>
            </div>
          ))}
          {expiring.map((p) => (
            <div key={`e${p.id}`} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0' }}>
              <span>{p.name}</span>
              <Badge tone="warn">Expires {p.expiry}</Badge>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}