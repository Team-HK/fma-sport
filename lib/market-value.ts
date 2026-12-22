export const MARKET_VALUE_CURRENCIES = [
  { code: "EUR", label: "Euro (€)" },
  { code: "USD", label: "Dollar US ($)" },
  { code: "XOF", label: "Franc CFA (FCFA)" },
] as const;

export type MarketValueCurrency = (typeof MARKET_VALUE_CURRENCIES)[number]["code"];

/** Official fixed parity of the CFA franc: 1 EUR = 655.957 XOF. */
const XOF_PER_EUR = 655.957;

export function isMarketValueCurrency(code: string): code is MarketValueCurrency {
  return MARKET_VALUE_CURRENCIES.some((c) => c.code === code);
}

/** "150 000 €", "150 000 $US", "98 000 000 F CFA" (French formatting, no decimals). */
export function formatMarketValue(amount: number, currency: string): string {
  const code = isMarketValueCurrency(currency) ? currency : "EUR";
  return new Intl.NumberFormat("fr-FR", { style: "currency", currency: code, maximumFractionDigits: 0 }).format(amount);
}

/** For a euro value, the exact FCFA equivalent (fixed parity). Null for other currencies. */
export function fcfaEquivalent(amount: number, currency: string): string | null {
  if (currency !== "EUR") return null;
  return formatMarketValue(Math.round(amount * XOF_PER_EUR), "XOF");
}

export type MarketValuePoint = { date: Date; amount: number };

export type MarketValueSummary = {
  /** Points oldest first (what the chart draws). */
  points: MarketValuePoint[];
  current: MarketValuePoint;
  /** Highest value ever recorded (the latest one if several are equal). */
  max: MarketValuePoint;
};

/** Current, maximum and ordered history of a player's market value; null when there is none. */
export function summarizeMarketValue(raw: { date: Date | string; amount: number }[] | undefined | null): MarketValueSummary | null {
  const points = (raw ?? [])
    .map((p) => ({ date: new Date(p.date), amount: p.amount }))
    .filter((p) => !Number.isNaN(p.date.getTime()))
    .sort((a, b) => a.date.getTime() - b.date.getTime());
  if (points.length === 0) return null;
  const max = points.reduce((best, p) => (p.amount >= best.amount ? p : best), points[0]);
  return { points, current: points[points.length - 1], max };
}

/** Parses the admin editor's "YYYY-MM-DD | amount" lines; invalid lines are ignored. */
export function parseMarketValueLines(value?: string): { date: Date; amount: number }[] {
  const rows: { date: Date; amount: number }[] = [];
  for (const line of (value ?? "").split("\n")) {
    const [datePart, amountPart] = line.split("|").map((c) => c.trim());
    if (!datePart || !/^\d{4}-\d{2}-\d{2}$/.test(datePart)) continue;
    const date = new Date(`${datePart}T00:00:00.000Z`);
    const amount = Math.round(Number(amountPart));
    if (Number.isNaN(date.getTime()) || !Number.isFinite(amount) || amount <= 0 || amount > 2_000_000_000) continue;
    rows.push({ date, amount });
  }
  return rows;
}
