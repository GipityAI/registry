-- Leaderboard kit: entries are public, and an email sign-in's player_ref was
-- 'email:<address>'. The submit function no longer stores those; this clears
-- the ones already saved. Idempotent.
UPDATE lb_entries SET player_ref = NULL WHERE player_ref LIKE 'email:%';
