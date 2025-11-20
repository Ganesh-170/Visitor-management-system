/*
  # Add photo column and update policies

  1. Changes
    - Add `photo` column to store visitor photos
    - Drop existing policies to avoid conflicts
    - Recreate policies with proper permissions
  
  2. Security
    - Enable RLS
    - Add policies for CRUD operations
*/

-- First drop all existing policies to avoid conflicts
DO $$ 
BEGIN
  -- Drop existing policies if they exist
  DROP POLICY IF EXISTS "Authenticated users can insert visitors" ON visitors;
  DROP POLICY IF EXISTS "Authenticated users can update visitors" ON visitors;
  DROP POLICY IF EXISTS "Authenticated users can view all visitors" ON visitors;
  DROP POLICY IF EXISTS "Authenticated users can delete visitors" ON visitors;
  DROP POLICY IF EXISTS "Users can insert their own profile" ON visitors;
  DROP POLICY IF EXISTS "Users can update their own profile" ON visitors;
  DROP POLICY IF EXISTS "Users can view their own profile" ON visitors;
END $$;

-- Add photo column if it doesn't exist
DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 
    FROM information_schema.columns 
    WHERE table_name = 'visitors' 
    AND column_name = 'photo'
  ) THEN
    ALTER TABLE visitors ADD COLUMN photo text;
  END IF;
END $$;

-- Create new policies
CREATE POLICY "Authenticated users can insert visitors v2"
  ON visitors
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update visitors v2"
  ON visitors
  FOR UPDATE
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can view all visitors v2"
  ON visitors
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can delete visitors v2"
  ON visitors
  FOR DELETE
  TO authenticated
  USING (true);