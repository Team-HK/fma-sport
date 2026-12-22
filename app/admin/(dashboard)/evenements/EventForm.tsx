"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef } from "react";
import { Input, Label, Textarea } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { ImageField } from "@/components/ui/ImageField";
import { GalleryField } from "@/components/ui/GalleryField";
import { upsertEvent, type EventActionState } from "@/app/actions/admin/events";
import type { EventCategoryItem } from "@/lib/event-categories";
import type { Event } from "@prisma/client";

const initialState: EventActionState = { success: false, message: "" };

export function EventForm({
  event,
  categories = [],
  onSuccess,
}: {
  event?: Event;
  categories?: EventCategoryItem[];
  onSuccess?: () => void;
}) {
  const action = upsertEvent.bind(null, event?.id ?? null);
  const [state, formAction, isPending] = useActionState(action, initialState);
  const didRun = useRef(false);

  useEffect(() => {
    if (state.success && didRun.current) onSuccess?.();
    didRun.current = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state]);

  return (
    <form action={formAction} className="space-y-4">
      {state.message && (
        <p role="alert" className={state.success ? "text-sm text-success" : "text-sm text-destructive"}>
          {state.message}
        </p>
      )}
      <div>
        <Label htmlFor="name">Nom de l&apos;événement *</Label>
        <Input id="name" name="name" defaultValue={event?.name} required />
      </div>
      <div>
        <Label htmlFor="category">Catégorie</Label>
        <select
          id="category"
          name="category"
          defaultValue={event?.category ?? ""}
          className="w-full rounded-[10px] border border-border bg-card px-4 py-3 text-base text-foreground"
        >
          <option value="">Aucune</option>
          {categories
            // Inactive categories can't be picked for new content, but the one already used stays listed.
            .filter((c) => c.active || c.slug === event?.category)
            .map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.label}
                {c.active ? "" : " (désactivée)"}
              </option>
            ))}
        </select>
        <Link
          href="/admin/evenements/categories"
          target="_blank"
          className="mt-1.5 inline-block text-xs font-medium text-primary hover:underline"
        >
          Gérer les catégories
        </Link>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="date">Date *</Label>
          <Input
            id="date"
            name="date"
            type="datetime-local"
            defaultValue={event?.date ? new Date(event.date).toISOString().slice(0, 16) : ""}
            required
          />
        </div>
        <div>
          <Label htmlFor="location">Lieu *</Label>
          <Input id="location" name="location" defaultValue={event?.location} required />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="price">Prix</Label>
          <Input id="price" name="price" defaultValue={event?.price ?? ""} />
        </div>
        <div>
          <Label htmlFor="contact">Contact</Label>
          <Input id="contact" name="contact" defaultValue={event?.contact ?? ""} />
        </div>
      </div>
      <div>
        <Label htmlFor="registrationConditions">Conditions d&apos;inscription</Label>
        <Textarea
          id="registrationConditions"
          name="registrationConditions"
          rows={2}
          defaultValue={event?.registrationConditions ?? ""}
        />
      </div>
      <ImageField id="poster" name="poster" label="Affiche" defaultValue={event?.poster} />
      <GalleryField
        name="photos"
        label="Photos de l'événement"
        kind="image"
        defaultValue={event?.photos ?? []}
        hint="Importez plusieurs photos : elles forment la galerie de la page publique."
      />
      <GalleryField
        name="videos"
        label="Vidéos de l'événement"
        kind="video"
        defaultValue={event?.videos ?? []}
        hint="Lien YouTube ou fichier vidéo (20 Mo maximum)."
      />
      <div>
        <Label htmlFor="results">Résultats</Label>
        <Textarea id="results" name="results" rows={2} defaultValue={event?.results ?? ""} />
      </div>
      <div>
        <Label htmlFor="status">Statut *</Label>
        <select
          id="status"
          name="status"
          defaultValue={event?.status ?? "DRAFT"}
          required
          className="w-full rounded-[10px] border border-border bg-card px-4 py-3 text-base text-foreground"
        >
          <option value="DRAFT">Brouillon</option>
          <option value="PUBLISHED">Publié</option>
          <option value="RESULTS_PUBLISHED">Résultats publiés</option>
        </select>
      </div>
      <div className="flex justify-end border-t border-border pt-4">
        <Button type="submit" disabled={isPending}>
          {isPending ? "Enregistrement..." : "Enregistrer"}
        </Button>
      </div>
    </form>
  );
}
