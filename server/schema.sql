CREATE TABLE IF NOT EXISTS gefen_storage (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  updated TEXT,
  updated_at TEXT NOT NULL
);
