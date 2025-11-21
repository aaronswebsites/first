/*
  # Update Contact Submissions Table

  1. Changes
    - Remove `address` column from `contact_submissions` table
    - This column is no longer needed as the contact form only collects:
      - Name
      - Email
      - Phone Number
      - Reason for Contact

  2. Notes
    - Using IF EXISTS to safely handle the column removal
    - Data in the address column will be dropped
*/

DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'contact_submissions' AND column_name = 'address'
  ) THEN
    ALTER TABLE contact_submissions DROP COLUMN address;
  END IF;
END $$;
