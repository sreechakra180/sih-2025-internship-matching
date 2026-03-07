/*
      # Add Company Verification Data

      This migration adds columns to the `companies` table to store company verification information.  It also creates new tables to store verification documents, trust score history, and scam detection reports.

      1. Modified Tables
        - `companies`
          - Added `verification_status` (JSONB) to store verification status for various documents.
          - Added `trust_score` (INTEGER) to store the company's trust score.

      2. New Tables
        - `company_verification_documents`
          - `id` (UUID, primary key)
          - `company_id` (UUID, foreign key referencing `companies`)
          - `document_type` (TEXT)
          - `document_url` (TEXT)
          - `status` (TEXT)
          - `created_at` (TIMESTAMP WITH TIME ZONE, default now())

        - `trust_score_history`
          - `id` (UUID, primary key)
          - `company_id` (UUID, foreign key referencing `companies`)
          - `score` (INTEGER)
          - `event` (TEXT)
          - `created_at` (TIMESTAMP WITH TIME ZONE, default now())

        - `scam_detection_reports`
          - `id` (UUID, primary key)
          - `project_id` (UUID, foreign key referencing `projects`)
          - `risk_level` (TEXT)
          - `risk_factors` (JSONB)
          - `created_at` (TIMESTAMP WITH TIME ZONE, default now())

      3. Security
        - Row Level Security (RLS) policies will be added to ensure data integrity and access control.

    */

    ALTER TABLE companies ADD COLUMN verification_status JSONB;
    ALTER TABLE companies ADD COLUMN trust_score INTEGER DEFAULT 0;

    CREATE TABLE IF NOT EXISTS company_verification_documents (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      company_id UUID NOT NULL,
      document_type TEXT NOT NULL,
      document_url TEXT NOT NULL,
      status TEXT NOT NULL,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
      FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS trust_score_history (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      company_id UUID NOT NULL,
      score INTEGER NOT NULL,
      event TEXT NOT NULL,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
      FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS scam_detection_reports (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      project_id UUID NOT NULL,
      risk_level TEXT NOT NULL,
      risk_factors JSONB NOT NULL,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
      FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
    );

    -- Add RLS policies here (omitted for brevity)
