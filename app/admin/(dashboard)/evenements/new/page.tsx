import { EventForm } from "../EventForm";
import { getEventCategories } from "@/lib/event-categories";

export const dynamic = "force-dynamic";

export default async function NewEventPage() {
  const categories = await getEventCategories();
  return (
    <div>
      <h1 className="font-heading text-2xl font-bold text-foreground">Nouvel événement</h1>
      <div className="mt-6">
        <EventForm categories={categories} />
      </div>
    </div>
  );
}
