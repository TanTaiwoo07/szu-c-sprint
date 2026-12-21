CREATE TABLE IF NOT EXISTS students (
  id TEXT PRIMARY KEY NOT NULL,
  verifier TEXT NOT NULL,
  version INTEGER NOT NULL DEFAULT 0,
  ciphertext TEXT,
  updated INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS sessions (
  ticket TEXT PRIMARY KEY NOT NULL,
  owner TEXT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  expires INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS expiry ON sessions(expires);
CREATE INDEX IF NOT EXISTS signed_in ON sessions(owner);

-- Existing C snapshots stay in students so previous clients keep working.
CREATE TABLE IF NOT EXISTS math_progress (
  owner TEXT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  course TEXT NOT NULL CHECK(course IN ('calc','la')),
  version INTEGER NOT NULL,
  ciphertext TEXT NOT NULL,
  updated INTEGER NOT NULL,
  PRIMARY KEY(owner, course)
);

CREATE TABLE IF NOT EXISTS ielts_progress (
  owner TEXT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  course TEXT NOT NULL CHECK(course='ielts'),
  version INTEGER NOT NULL,
  ciphertext TEXT NOT NULL,
  updated INTEGER NOT NULL,
  PRIMARY KEY(owner, course)
);
