export function fmt(v: any): string {
  const n = parseFloat(v);
  if (isNaN(n)) return String(v ?? "—");
  if (Math.abs(n) >= 1e9) return (n / 1e9).toFixed(2) + "B";
  if (Math.abs(n) >= 1e6) return (n / 1e6).toFixed(2) + "M";
  if (Math.abs(n) >= 1e3) return n.toLocaleString(undefined, { maximumFractionDigits: 0 });
  return n % 1 === 0 ? n.toLocaleString() : n.toFixed(2);
}

export function fmtFull(v: any): string {
  const n = parseFloat(v);
  if (isNaN(n)) return "—";
  return n % 1 === 0 ? n.toLocaleString() : n.toFixed(2);
}

export function trunc(s: string, m = 14): string {
  return s && s.length > m ? s.slice(0, m - 1) + "…" : s;
}

export function fmtMonth(s: string): string {
  const mn = ["", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  if (/^\d{4}-\d{2}$/.test(s)) {
    const [y, mo] = s.split("-");
    return mn[parseInt(mo)] + "'" + y.slice(2);
  }
  if (/^\d{1,2}$/.test(s)) {
    const n = parseInt(s);
    return mn[n] || s;
  }
  return trunc(s, 8);
}
