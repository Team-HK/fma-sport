import { prisma } from "@/lib/prisma";
import { cachedQuery } from "@/lib/cache";
import { DEFAULT_EVENT_CATEGORIES } from "@/lib/constants";

export type EventCategoryItem = {
  slug: string;
  label: string;
  order: number;
  active: boolean;
  locked: boolean;
};

const DEFAULTS: EventCategoryItem[] = DEFAULT_EVENT_CATEGORIES.map((c, index) => ({
  slug: c.slug,
  label: c.label,
  order: index + 1,
  active: true,
  locked: c.locked,
}));

/** Prisma "table does not exist": the migration hasn't run yet, fall back to the defaults. */
function isMissingTable(error: unknown) {
  const code = (error as { code?: string } | null)?.code;
  return code === "P2021" || code === "P2022";
}

/** Every event category, ordered (cached; expired by the admin actions). */
export const getEventCategories = cachedQuery("getEventCategories", async (): Promise<EventCategoryItem[]> => {
  try {
    const rows = await prisma.eventCategory.findMany({
      orderBy: [{ order: "asc" }, { label: "asc" }],
      select: { slug: true, label: true, order: true, active: true, locked: true },
    });
    return rows.length > 0 ? rows : DEFAULTS;
  } catch (error) {
    if (isMissingTable(error)) return DEFAULTS;
    throw error;
  }
});

/** slug -> label, including inactive categories (articles keep showing their label). */
export async function getEventCategoryLabels(): Promise<Record<string, string>> {
  const categories = await getEventCategories().catch(() => DEFAULTS);
  return Object.fromEntries(categories.map((c) => [c.slug, c.label]));
}

/** Categories visitors can filter by: active ones only. */
export async function getActiveEventCategories(): Promise<EventCategoryItem[]> {
  const categories = await getEventCategories().catch(() => DEFAULTS);
  return categories.filter((c) => c.active);
}
