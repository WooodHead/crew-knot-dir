CREATE TABLE IF NOT EXISTS crew_presets (
  id TEXT PRIMARY KEY,
  owner_user_id TEXT NOT NULL,
  label TEXT NOT NULL,
  techs INTEGER NOT NULL,
  assets INTEGER NOT NULL,
  sites INTEGER NOT NULL,
  cycle TEXT NOT NULL CHECK (cycle IN ('annual', 'monthly')),
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_crew_presets_owner_created
  ON crew_presets (owner_user_id, created_at DESC);
