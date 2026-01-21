-- ================================================================================
-- EPISODE POLL APP - SUPABASE DATABASE SETUP
-- ================================================================================
-- Run this SQL in your Supabase SQL Editor to set up the database schema
-- https://app.supabase.com/project/YOUR_PROJECT_ID/sql/new

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Episodes table
CREATE TABLE episodes (
  id BIGSERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  season INTEGER NOT NULL,
  episode_number INTEGER NOT NULL,
  release_date DATE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Polls table
CREATE TABLE polls (
  id BIGSERIAL PRIMARY KEY,
  episode_id BIGINT REFERENCES episodes(id) ON DELETE CASCADE,
  question TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Poll options table
CREATE TABLE poll_options (
  id BIGSERIAL PRIMARY KEY,
  poll_id BIGINT REFERENCES polls(id) ON DELETE CASCADE,
  text TEXT NOT NULL,
  description TEXT,
  votes INTEGER DEFAULT 0
);

-- Indexes for better performance
CREATE INDEX idx_episodes_season ON episodes(season);
CREATE INDEX idx_polls_episode_id ON polls(episode_id);
CREATE INDEX idx_poll_options_poll_id ON poll_options(poll_id);

-- Function to increment votes atomically
CREATE OR REPLACE FUNCTION increment_vote(option_id BIGINT)
RETURNS VOID AS $$
BEGIN
  UPDATE poll_options
  SET votes = votes + 1
  WHERE id = option_id;
END;
$$ LANGUAGE plpgsql;

-- Enable Row Level Security (RLS) - Optional for public app
ALTER TABLE episodes ENABLE ROW LEVEL SECURITY;
ALTER TABLE polls ENABLE ROW LEVEL SECURITY;
ALTER TABLE poll_options ENABLE ROW LEVEL SECURITY;

-- Public read access policies
CREATE POLICY "Public episodes read access" ON episodes FOR SELECT USING (true);
CREATE POLICY "Public polls read access" ON polls FOR SELECT USING (true);
CREATE POLICY "Public poll_options read access" ON poll_options FOR SELECT USING (true);

-- Public insert access policies
CREATE POLICY "Public episodes insert access" ON episodes FOR INSERT WITH CHECK (true);
CREATE POLICY "Public polls insert access" ON polls FOR INSERT WITH CHECK (true);
CREATE POLICY "Public poll_options insert access" ON poll_options FOR INSERT WITH CHECK (true);

-- Public update access for votes
CREATE POLICY "Public poll_options update access" ON poll_options FOR UPDATE USING (true);

-- ================================================================================
-- SAMPLE DATA (Optional - uncomment to add test data)
-- ================================================================================

-- INSERT INTO episodes (title, description, season, episode_number, release_date) VALUES
-- ('Pilot', 'The beginning of an epic journey', 1, 1, '2024-01-01'),
-- ('The Challenge', 'Our heroes face their first test', 1, 2, '2024-01-08'),
-- ('New Beginnings', 'Season 2 kicks off with a bang', 2, 1, '2024-06-01');

-- INSERT INTO polls (episode_id, question) VALUES
-- (1, 'What was your favorite moment in the pilot?'),
-- (2, 'Who handled the challenge best?');

-- INSERT INTO poll_options (poll_id, text, description, votes) VALUES
-- (1, 'The opening scene', 'The dramatic introduction', 10),
-- (1, 'The plot twist', 'Nobody saw it coming', 25),
-- (1, 'The ending', 'Set up perfectly for episode 2', 15),
-- (2, 'Character A', 'Showed great leadership', 20),
-- (2, 'Character B', 'Clever problem solving', 18),
-- (2, 'Character C', 'Unexpected hero', 12);
