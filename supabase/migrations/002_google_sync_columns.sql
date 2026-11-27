-- =============================================================================
-- Migration 002: Google Sheets & Google Calendar Sync Metadata on Appointments
-- Run this in Supabase SQL Editor after 001_initial_schema.sql
-- =============================================================================

ALTER TABLE public.appointments
  ADD COLUMN IF NOT EXISTS google_sheet_synced BOOLEAN NOT NULL DEFAULT FALSE,
  ADD COLUMN IF NOT EXISTS google_calendar_event_id TEXT DEFAULT '';
