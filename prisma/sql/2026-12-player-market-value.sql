-- Player market value: currency + negotiable flag on players, and a history table (one row per date).
-- Purely additive (nothing existing is altered beyond two new defaulted columns).
-- Apply BEFORE deploying the code that reads it:
--   psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -1 -f prisma/sql/2026-12-player-market-value.sql
-- Undo: prisma/sql/2026-12-player-market-value.rollback.sql

ALTER TABLE "players"
    ADD COLUMN "marketValueCurrency" TEXT NOT NULL DEFAULT 'EUR',
    ADD COLUMN "priceNegotiable" BOOLEAN NOT NULL DEFAULT false;

CREATE TABLE "player_market_values" (
    "id" TEXT NOT NULL,
    "playerId" TEXT NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "amount" INTEGER NOT NULL,

    CONSTRAINT "player_market_values_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "player_market_values_playerId_date_idx" ON "player_market_values"("playerId", "date");

ALTER TABLE "player_market_values" ADD CONSTRAINT "player_market_values_playerId_fkey"
    FOREIGN KEY ("playerId") REFERENCES "players"("id") ON DELETE CASCADE ON UPDATE CASCADE;
