/*
      # Create Users Table

      This migration creates the `users` table, which will store user information.  It includes a unique email address and a timestamp for creation.

      1. New Tables
        - `users`
          - `id` (UUID, primary key)
          - `email` (TEXT, unique, not null)
          - `created_at` (TIMESTAMP WITH TIME ZONE, default now())

      2. Security
        - Row Level Security (RLS) will be enabled to restrict access to user data based on authentication.

    */
    CREATE TABLE IF NOT EXISTS users (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      email TEXT UNIQUE NOT NULL,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
    );

    ALTER TABLE users ENABLE ROW LEVEL SECURITY;

    CREATE POLICY "Users can read their own data"
      ON users
      FOR SELECT
      TO authenticated
      USING (auth.uid() = id);

    CREATE POLICY "Users can update their own data"
      ON users
      FOR UPDATE
      TO authenticated
      USING (auth.uid() = id);
