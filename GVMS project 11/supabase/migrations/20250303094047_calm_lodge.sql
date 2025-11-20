/*
  # Create visitors and profiles tables

  1. New Tables
    - `visitors`
      - `id` (uuid, primary key)
      - `name` (text)
      - `email` (text)
      - `phone` (text)
      - `purpose` (text)
      - `host` (text)
      - `check_in` (timestamptz)
      - `check_out` (timestamptz, nullable)
      - `status` (text)
      - `created_at` (timestamptz)
    - `profiles`
      - `id` (uuid, primary key, references auth.users)
      - `full_name` (text)
      - `department` (text)
      - `role` (text)
      - `created_at` (timestamptz)
  2. Security
    - Enable RLS on both tables
    - Add policies for authenticated users
*/

-- Create visitors table
CREATE TABLE IF NOT EXISTS visitors (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  purpose text NOT NULL,
  host text NOT NULL,
  check_in timestamptz DEFAULT now(),
  check_out timestamptz,
  status text DEFAULT 'active',
  created_at timestamptz DEFAULT now()
);

-- Create profiles table for admin users
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users ON DELETE CASCADE,
  full_name text NOT NULL,
  department text NOT NULL,
  role text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE visitors ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Create policies for visitors table
CREATE POLICY "Authenticated users can view all visitors"
  ON visitors
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert visitors"
  ON visitors
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update visitors"
  ON visitors
  FOR UPDATE
  TO authenticated
  USING (true);

-- Create policies for profiles table
CREATE POLICY "Users can view their own profile"
  ON profiles
  FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
  ON profiles
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can insert their own profile"
  ON profiles
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);