/*
      # Initial Schema

      This migration creates the initial tables for the internship platform.

      1. New Tables:
        - users: id (UUID, primary key), email (TEXT, unique, not null), password_hash (TEXT), role (TEXT), created_at (TIMESTAMP WITH TIME ZONE, default now()), updated_at (TIMESTAMP WITH TIME ZONE)
        - profiles: id (UUID, primary key), user_id (UUID, foreign key referencing users), full_name (TEXT), avatar_url (TEXT), bio (TEXT), website (TEXT), phone (TEXT), updated_at (TIMESTAMP WITH TIME ZONE)
        - student_profiles: id (UUID, primary key), profile_id (UUID, foreign key referencing profiles), university (TEXT), degree (TEXT), graduation_year (INTEGER), skills (TEXT[]), resume_url (TEXT)
        - company_profiles: id (UUID, primary key), profile_id (UUID, foreign key referencing profiles), company_name (TEXT), industry (TEXT), size (TEXT), website (TEXT), description (TEXT)
        - internships: id (UUID, primary key), company_id (UUID, foreign key referencing company_profiles), title (TEXT), description (TEXT), skills (TEXT[]), location (TEXT), type (TEXT), duration (INTEGER), stipend (INTEGER), deadline (TIMESTAMP WITH TIME ZONE), created_at (TIMESTAMP WITH TIME ZONE, default now()), updated_at (TIMESTAMP WITH TIME ZONE)
        - applications: id (UUID, primary key), internship_id (UUID, foreign key referencing internships), student_id (UUID, foreign key referencing student_profiles), status (TEXT), cover_letter (TEXT), created_at (TIMESTAMP WITH TIME ZONE, default now()), updated_at (TIMESTAMP WITH TIME ZONE)
        - saved_internships: id (UUID, primary key), student_id (UUID, foreign key referencing student_profiles), internship_id (UUID, foreign key referencing internships), created_at (TIMESTAMP WITH TIME ZONE, default now())

      2. Security:
        - Row Level Security (RLS) will be implemented in subsequent migrations.

    */

    CREATE TABLE IF NOT EXISTS users (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT,
      role TEXT NOT NULL,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
      updated_at TIMESTAMP WITH TIME ZONE
    );

    CREATE TABLE IF NOT EXISTS profiles (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id UUID NOT NULL,
      full_name TEXT,
      avatar_url TEXT,
      bio TEXT,
      website TEXT,
      phone TEXT,
      updated_at TIMESTAMP WITH TIME ZONE,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS student_profiles (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      profile_id UUID NOT NULL,
      university TEXT,
      degree TEXT,
      graduation_year INTEGER,
      skills TEXT[],
      resume_url TEXT,
      FOREIGN KEY (profile_id) REFERENCES profiles(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS company_profiles (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      profile_id UUID NOT NULL,
      company_name TEXT,
      industry TEXT,
      size TEXT,
      website TEXT,
      description TEXT,
      FOREIGN KEY (profile_id) REFERENCES profiles(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS internships (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      company_id UUID NOT NULL,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      skills TEXT[] NOT NULL,
      location TEXT NOT NULL,
      type TEXT NOT NULL,
      duration INTEGER NOT NULL,
      stipend INTEGER NOT NULL,
      deadline TIMESTAMP WITH TIME ZONE NOT NULL,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
      updated_at TIMESTAMP WITH TIME ZONE,
      FOREIGN KEY (company_id) REFERENCES company_profiles(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS applications (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      internship_id UUID NOT NULL,
      student_id UUID NOT NULL,
      status TEXT NOT NULL,
      cover_letter TEXT,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
      updated_at TIMESTAMP WITH TIME ZONE,
      FOREIGN KEY (internship_id) REFERENCES internships(id) ON DELETE CASCADE,
      FOREIGN KEY (student_id) REFERENCES student_profiles(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS saved_internships (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      student_id UUID NOT NULL,
      internship_id UUID NOT NULL,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
      FOREIGN KEY (student_id) REFERENCES student_profiles(id) ON DELETE CASCADE,
      FOREIGN KEY (internship_id) REFERENCES internships(id) ON DELETE CASCADE
    );
