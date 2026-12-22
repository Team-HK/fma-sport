ALTER TABLE "events" DROP CONSTRAINT "events_category_fkey";
DROP INDEX "events_category_idx";
ALTER TABLE "events" DROP COLUMN "category";
DROP TABLE "event_categories";
