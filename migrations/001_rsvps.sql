CREATE TABLE IF NOT EXISTS wedding_rsvps (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  guest_name TEXT NOT NULL,
  email TEXT,
  attendance TEXT NOT NULL CHECK (attendance IN ('joyfully_accepts', 'regretfully_declines')),
  party_size INTEGER NOT NULL DEFAULT 1 CHECK (party_size BETWEEN 1 AND 10),
  dietary_notes TEXT,
  message TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS wedding_rsvps_created_at_idx ON wedding_rsvps (created_at DESC);