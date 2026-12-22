-- Event categories (Admin > Événements > Catégories). Additive: one new table, one nullable column.
--
--   1. creates "event_categories" with the 3 starting categories (Détection, Tournoi, Masterclass);
--   2. adds "events"."category" (nullable) with a foreign key to it;
--   3. files the existing events by the obvious word in their name (only events that have no category yet).
--
-- Apply ONCE, before deploying the code that reads it:
--   psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -1 -f prisma/sql/2026-12-event-categories.sql
-- Undo: prisma/sql/2026-12-event-categories.rollback.sql

CREATE TABLE "event_categories" (
    "slug" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "order" INTEGER NOT NULL DEFAULT 0,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "locked" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "event_categories_pkey" PRIMARY KEY ("slug")
);

CREATE INDEX "event_categories_active_order_idx" ON "event_categories"("active", "order");

INSERT INTO "event_categories" ("slug", "label", "order", "active", "locked", "updatedAt") VALUES
    ('DETECTION', 'Détection', 1, true, false, CURRENT_TIMESTAMP),
    ('TOURNOI', 'Tournoi', 2, true, false, CURRENT_TIMESTAMP),
    ('MASTERCLASS', 'Masterclass', 3, true, false, CURRENT_TIMESTAMP);

ALTER TABLE "events" ADD COLUMN "category" TEXT;

CREATE INDEX "events_category_idx" ON "events"("category");

ALTER TABLE "events" ADD CONSTRAINT "events_category_fkey"
    FOREIGN KEY ("category") REFERENCES "event_categories"("slug") ON DELETE SET NULL ON UPDATE CASCADE;

UPDATE "events" SET "category" = 'DETECTION'   WHERE "category" IS NULL AND "name" ILIKE '%détection%';
UPDATE "events" SET "category" = 'TOURNOI'     WHERE "category" IS NULL AND "name" ILIKE '%tournoi%';
UPDATE "events" SET "category" = 'MASTERCLASS' WHERE "category" IS NULL AND "name" ILIKE '%masterclass%';
