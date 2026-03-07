/*
      # Create Companies Table

      This migration creates the `companies` table, which will store information about companies using the platform.  It includes basic company details and a foreign key relationship to the `users` table.

      1. New Tables
        - `companies`
          - `id` (UUID, primary key)
          - `user_id` (UUID, foreign key referencing `users`)
          - `name` (TEXT, not null)
          - `website` (TEXT)
          - `description` (TEXT)
          - `created_at` (TIMESTAMP WITH TIME ZONE, default now())

      2. Security
        - Row Level Security (RLS) will be enabled to restrict access to company data based on user authentication.

    */

    CREATE TABLE IF NOT EXISTS companies (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id UUID NOT NULL,
      name TEXT NOT NULL,
      website TEXT,
      description TEXT,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    ALTER TABLE companies ENABLE ROW LEVEL SECURITY;

    CREATE POLICY "Company owners can view their own company data"
      ON companies
      FOR SELECT
      TO authenticated
      USING (auth.uid() = user_id);

    CREATE POLICY "Company owners can update their own company data"
      ON companies
      FOR UPDATE
      TO authenticated
      USING (auth.uid() = user_id);
