import React, { createContext, useContext, useEffect, useReducer, useCallback } from 'react';
import { buildSeed } from '../db/seed.js';
import { uid, todayStr } from '../lib/format.js';

const KEY = 'bakery_db_v1';
const StoreCtx = createContext(null);

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) { /* fall through to seed */ }
  return buildSeed();
}

// Applies a stock change and logs it for the adjustment history.
function applyStock(db, type, id, delta, reason, log = true) {
  const list = type === 'product' ? db.products : db.ingredients;
  const idx = list.findIndex((x) => x.id === id);
  if (idx < 0) return db;
  const item = list[idx];
  const field = type === 'product' ? 'quantity' : 'stock';
  const next = { ...item, [field]: Math.max(0, Number(item[field]) + delta) };
  const newList = [...list];
  newList[idx] = next;
  const key = type === 'product' ? 'products' : 'ingredients';
  const out = { ...db, [key]: newList };
  if (log) {
    out.stockMovements = [
      { id: uid('mv'), date: new Date().toISOString(), itemType: type, itemId: id, qty: delta, reason },
      ...db.stockMovements,
    ];
  }
  return out;
}

function reducer(state, action) {
  const p = action.payload;
  switch (action.type) {
    case 'RESET':
      return buildSeed();

    case 'UPSERT': {
      const list = state[p.key];
      const exists = list.some((x) => x.id === p.item.id);
      const next = exists
        ? list.map((x) => (x.id === p.item.id ? { ...x, ...p.item } : x))
        : [{ ...p.item, id: p.item.id || uid(p.key.slice(0, 3)) }, ...list];
      return { ...state, [p.key]: next };
    }

    case 'DELETE':
      return { ...state, [p.key]: state[p.key].filter((x) => x.id !== p.id) };

    case 'SET_SETTINGS':
      return { ...state, settings: { ...state.settings, ...p } };

    case 'STOCK_ADJUST':
      return applyStock(state, p.itemType, p.itemId, p.qty, p.reason);

    case 'COMPLETE_SALE': {
      // Save sale, deduct product stock, update customer loyalty & balance.
      let db = { ...state, sales: [p.sale, ...state.sales] };
      p.sale.items.forEach((it) => {
        db = applyStock(db, 'product', it.productId, -it.qty, `Sale ${p.sale.id}`);
      });
      if (p.sale.customerId) {
        db = {
          ...db,
          customers: db.customers.map((c) => {
            if (c.id !== p.sale.customerId) return c;
            const earned = Math.floor(p.sale.total / 100);
            const balance = p.sale.paymentMethod === 'Credit' ? c.balance + p.sale.total : c.balance;
            return { ...c, loyaltyPoints: c.loyaltyPoints + earned, balance };
          }),
        };
      }
      return db;
    }

    case 'RECEIVE_PURCHASE': {
      // Save purchase and add received ingredients into stock.
      let db = { ...state, purchases: [p.purchase, ...state.purchases] };
      p.purchase.items.forEach((it) => {
        db = applyStock(db, 'ingredient', it.ingredientId, it.qty, `Purchase ${p.purchase.id}`);
        db = {
          ...db,
          ingredients: db.ingredients.map((ing) =>
            ing.id === it.ingredientId ? { ...ing, unitCost: it.unitCost } : ing
          ),
        };
      });
      db = {
        ...db,
        suppliers: db.suppliers.map((s) =>
          s.id === p.purchase.supplierId
            ? { ...s, balance: s.balance + (p.purchase.total - p.purchase.paid) }
            : s
        ),
      };
      return db;
    }

    case 'PAY_SUPPLIER':
      return {
        ...state,
        suppliers: state.suppliers.map((s) =>
          s.id === p.supplierId ? { ...s, balance: Math.max(0, s.balance - p.amount) } : s
        ),
      };

    case 'COLLECT_PAYMENT':
      return {
        ...state,
        customers: state.customers.map((c) =>
          c.id === p.customerId ? { ...c, balance: Math.max(0, c.balance - p.amount) } : c
        ),
      };

    case 'REDEEM_POINTS':
      return {
        ...state,
        customers: state.customers.map((c) =>
          c.id === p.customerId ? { ...c, loyaltyPoints: Math.max(0, c.loyaltyPoints - p.points) } : c
        ),
      };

    case 'RUN_PRODUCTION': {
      // Consume raw materials, add finished goods, log the batch.
      const recipe = state.recipes.find((r) => r.id === p.batch.recipeId);
      let db = { ...state, productions: [p.batch, ...state.productions] };
      if (recipe) {
        const scale = p.batch.plannedQty / recipe.yieldQty;
        recipe.ingredients.forEach((ri) => {
          db = applyStock(db, 'ingredient', ri.ingredientId, -(ri.qty * scale), `Production ${p.batch.id}`);
        });
      }
      db = applyStock(db, 'product', p.batch.productId, p.batch.producedQty, `Production ${p.batch.id}`);
      if (p.batch.wastedQty > 0) {
        db = applyStock(db, 'product', p.batch.productId, -p.batch.wastedQty, `Wasted in ${p.batch.id}`);
      }
      return db;
    }

    case 'UPSERT_RECIPE':
      return {
        ...state,
        recipes: state.recipes.some((r) => r.id === p.recipe.id)
          ? state.recipes.map((r) => (r.id === p.recipe.id ? p.recipe : r))
          : [p.recipe, ...state.recipes],
      };

    case 'MARK_PAYROLL_PAID':
      return { ...state, payroll: state.payroll.map((x) => (x.id === p.id ? { ...x, paid: true } : x)) };

    default:
      return state;
  }
}

export function StoreProvider({ children }) {
  const [state, dispatchRaw] = useReducer(reducer, null, load);

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* quota */ }
  }, [state]);

  const dispatch = useCallback((type, payload = {}) => dispatchRaw({ type, payload }), []);

  return (
    <StoreCtx.Provider value={{ db: state, dispatch }}>
      {children}
    </StoreCtx.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreCtx);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}

export { todayStr };