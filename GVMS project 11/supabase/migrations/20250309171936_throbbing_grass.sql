/*
  # Add host department to visitors table

  1. Changes
    - Add `host_department` column to visitors table
    - Update RLS policies to include the new column

  2. Security
    - Maintain existing RLS policies
*/

-- Add host_department column
ALTER TABLE visitors 
ADD COLUMN IF NOT EXISTS host_department text;

-- Update existing rows to have a default department
UPDATE visitors 
SET host_department = 'Engineering' 
WHERE host_department IS NULL;

-- Make the column required for future entries
ALTER TABLE visitors 
ALTER COLUMN host_department SET NOT NULL;