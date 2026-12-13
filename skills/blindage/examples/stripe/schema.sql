-- Blindage — schéma D1 minimal pour examples/stripe/stripe.js
-- Appliquer : npx wrangler d1 execute NOM_DE_LA_BASE --remote --file=schema.sql

CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  plan TEXT,                         -- 'monthly' | 'lifetime' | NULL
  has_access INTEGER NOT NULL DEFAULT 0,
  stripe_customer_id TEXT,
  stripe_subscription_id TEXT,
  subscription_status TEXT,
  current_period_end INTEGER
);
CREATE INDEX IF NOT EXISTS users_stripe_customer ON users (stripe_customer_id);

-- Dédoublonnage des webhooks : la clé primaire rend la réservation atomique.
CREATE TABLE IF NOT EXISTS stripe_events (
  id TEXT PRIMARY KEY,               -- event.id Stripe (evt_…)
  status TEXT NOT NULL,              -- 'processing' | 'done'
  updated_at INTEGER NOT NULL
);
-- Nettoyage conseillé (Cron Trigger) : Stripe ne renvoie plus un événement après 3 jours.
-- DELETE FROM stripe_events WHERE status = 'done' AND updated_at < (strftime('%s','now') - 30*86400) * 1000;
