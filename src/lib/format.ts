/** Format a PKR number: 4500000 -> "PKR 45 lakh", 23500000 -> "PKR 2.35 crore". */
export function fmtPkr(n: number): string {
  if (!n || Number.isNaN(n)) return "PKR —";
  const lakh = n / 100000;
  if (lakh >= 100) {
    const crore = lakh / 100;
    return `PKR ${Number(crore.toFixed(2))} crore`;
  }
  return `PKR ${Number(lakh.toFixed(2))} lakh`;
}

/** Short form without the PKR prefix, for table cells. */
export function fmtPkrShort(n: number): string {
  return fmtPkr(n).replace("PKR ", "");
}

/** Parse a price typed as "45 lakh", "2.5 crore", "4500000" or "45,00,000" into PKR. */
export function parsePkr(input: string): number | null {
  if (!input) return null;
  const s = input.trim().toLowerCase().replace(/,/g, "").replace(/^pkr\s*/, "");
  const crore = s.match(/([\d.]+)\s*crore/);
  if (crore) return Math.round(Number(crore[1]) * 10000000);
  const lakh = s.match(/([\d.]+)\s*lakh/);
  if (lakh) return Math.round(Number(lakh[1]) * 100000);
  const n = Number(s);
  return Number.isFinite(n) && n > 0 ? Math.round(n) : null;
}

export function uid(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}
