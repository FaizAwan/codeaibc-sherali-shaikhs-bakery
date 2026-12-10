export const CURRENCY = 'PKR';

export function money(value, currency = CURRENCY) {
  const n = Number(value) || 0;
  return `${currency} ${n.toLocaleString('en-PK', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function num(value) {
  return (Number(value) || 0).toLocaleString('en-PK');
}

export function dateStr(d) {
  const date = d instanceof Date ? d : new Date(d);
  return date.toISOString().slice(0, 10);
}

export function todayStr() {
  return dateStr(new Date());
}

export function dateTime(iso) {
  return new Date(iso).toLocaleString('en-PK', { dateStyle: 'medium', timeStyle: 'short' });
}

export function uid(prefix = 'id') {
  return `${prefix}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
}

export function daysFromNow(n) {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return dateStr(d);
}

export function escapeCsv(v) {
  const s = v === null || v === undefined ? '' : String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export function downloadCsv(filename, rows) {
  const csv = rows.map((r) => r.map(escapeCsv).join(',')).join('\n');
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename.endsWith('.csv') ? filename : `${filename}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

export function printReport(title, html) {
  const w = window.open('', '_blank', 'width=900,height=700');
  if (!w) return;
  w.document.write(`<html><head><title>${title}</title>
    <style>body{font-family:Arial,sans-serif;padding:24px;color:#3b2a1a}
    h1{color:#b45309}table{width:100%;border-collapse:collapse;margin-top:12px}
    th,td{border-bottom:1px solid #e7d7c1;padding:8px;text-align:left;font-size:13px}
    th{background:#fdf3e4}.right{text-align:right}</style></head><body>
    <h1>${title}</h1>${html}<script>window.onload=()=>window.print()<\/script></body></html>`);
  w.document.close();
}