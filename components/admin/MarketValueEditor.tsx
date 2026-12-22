"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { Label } from "@/components/ui/Input";

type Row = { date: string; amount: string };

const cell =
  "w-full rounded-lg border border-border bg-card px-2.5 py-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/30";

const today = () => new Date().toISOString().slice(0, 10);

/**
 * Editable history of a player's market value (one row per date). Submits through one hidden
 * `marketValues` field with one `YYYY-MM-DD | amount` line per row. The most recent row is the
 * current value shown on the public profile; the highest row is the maximum.
 */
export function MarketValueEditor({
  defaultValue = [],
  currencyId,
}: {
  defaultValue?: { date: Date | string; amount: number }[];
  /** id of the currency <select>, so the amount label follows the chosen currency. */
  currencyId: string;
}) {
  const [rows, setRows] = useState<Row[]>(() =>
    defaultValue
      .map((p) => ({ date: new Date(p.date).toISOString().slice(0, 10), amount: String(p.amount) }))
      .sort((a, b) => b.date.localeCompare(a.date))
  );

  const serialized = rows
    .filter((r) => /^\d{4}-\d{2}-\d{2}$/.test(r.date) && Number(r.amount) > 0)
    .map((r) => `${r.date} | ${Math.round(Number(r.amount))}`)
    .join("\n");

  function update(index: number, patch: Partial<Row>) {
    setRows((current) => current.map((row, i) => (i === index ? { ...row, ...patch } : row)));
  }

  return (
    <div>
      <Label>Historique de la valeur</Label>
      <input type="hidden" name="marketValues" value={serialized} />
      <div className="space-y-2">
        {rows.map((row, index) => (
          <div key={index} className="flex items-center gap-2">
            <input
              type="date"
              value={row.date}
              onChange={(e) => update(index, { date: e.target.value })}
              aria-label="Date de la valeur"
              className={cell + " max-w-[11rem]"}
            />
            <input
              type="number"
              min={1}
              step={1000}
              inputMode="numeric"
              value={row.amount}
              onChange={(e) => update(index, { amount: e.target.value })}
              aria-label="Montant"
              placeholder="Montant"
              className={cell + " tabular-nums"}
              data-currency-for={currencyId}
            />
            <button
              type="button"
              onClick={() => setRows((current) => current.filter((_, i) => i !== index))}
              aria-label="Supprimer cette valeur"
              className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted-foreground hover:bg-destructive-soft hover:text-destructive"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        ))}
        {rows.length === 0 && (
          <p className="rounded-lg border border-dashed border-border px-3 py-3 text-sm text-muted-foreground">
            Aucune valeur. Ajoutez au moins une ligne pour afficher la valeur marchande sur la fiche.
          </p>
        )}
      </div>
      <button
        type="button"
        onClick={() => setRows((current) => [{ date: today(), amount: "" }, ...current])}
        className="mt-3 inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-[10px] border border-border bg-card px-3.5 text-sm font-medium text-foreground hover:bg-muted"
      >
        <Plus className="h-4 w-4" aria-hidden="true" />
        Ajouter une valeur
      </button>
      <p className="mt-1.5 text-xs text-muted-foreground">
        La valeur la plus récente est la valeur actuelle. Avec au moins 2 dates, une courbe d&apos;évolution s&apos;affiche
        sur la fiche publique.
      </p>
    </div>
  );
}
