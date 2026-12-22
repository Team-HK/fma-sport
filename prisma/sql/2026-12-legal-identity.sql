-- NINEA / RCCM become editable settings (Admin > Référentiels). Purely additive: two nullable columns.
-- Apply BEFORE deploying the code that reads them:
--   psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -1 -f prisma/sql/2026-12-legal-identity.sql
-- Undo: prisma/sql/2026-12-legal-identity.rollback.sql
ALTER TABLE "site_settings" ADD COLUMN "ninea" TEXT, ADD COLUMN "rccm" TEXT;
