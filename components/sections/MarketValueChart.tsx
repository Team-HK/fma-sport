import { formatMarketValue, type MarketValuePoint } from "@/lib/market-value";

const dateLabel = (d: Date) => new Intl.DateTimeFormat("fr-FR", { month: "short", year: "numeric" }).format(d);

/** Area chart of a player's market-value history (inline SVG, evenly spaced points). */
export function MarketValueChart({
  points,
  currency,
  maxIndex,
}: {
  points: MarketValuePoint[];
  currency: string;
  /** Index of the highest point, drawn in the accent colour. */
  maxIndex: number;
}) {
  if (points.length < 2) return null;

  const W = 600;
  const H = 180;
  const padX = 14;
  const padTop = 22;
  const padBottom = 14;
  const top = Math.max(...points.map((p) => p.amount)) * 1.12 || 1;
  const x = (i: number) => padX + (i * (W - 2 * padX)) / (points.length - 1);
  const y = (v: number) => padTop + (H - padTop - padBottom) * (1 - v / top);
  const line = points.map((p, i) => `${x(i)},${y(p.amount)}`).join(" ");
  const summary = `Évolution de la valeur marchande de ${dateLabel(points[0].date)} à ${dateLabel(points[points.length - 1].date)} : de ${formatMarketValue(points[0].amount, currency)} à ${formatMarketValue(points[points.length - 1].amount, currency)}.`;

  return (
    <figure>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={summary} className="h-auto w-full">
        <polygon points={`${x(0)},${H - padBottom} ${line} ${x(points.length - 1)},${H - padBottom}`} className="fill-primary" />
        <polyline points={line} fill="none" strokeWidth={2} strokeLinejoin="round" className="stroke-white" />
        {points.map((p, i) => (
          <circle
            key={`${p.date.toISOString()}-${i}`}
            cx={x(i)}
            cy={y(p.amount)}
            r={i === maxIndex ? 6 : 3.5}
            strokeWidth={2}
            className={i === maxIndex ? "fill-accent stroke-white" : "fill-white stroke-primary"}
          >
            <title>{`${dateLabel(p.date)} : ${formatMarketValue(p.amount, currency)}`}</title>
          </circle>
        ))}
      </svg>
      <figcaption className="mt-1 flex justify-between text-[11px] text-muted-foreground">
        <span>{dateLabel(points[0].date)}</span>
        <span>{dateLabel(points[points.length - 1].date)}</span>
      </figcaption>
    </figure>
  );
}
