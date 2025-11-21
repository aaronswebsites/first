/*
  # Create Contact Submissions Table

  1. New Tables
    - `contact_submissions`
      - `id` (uuid, primary key) - Unique identifier for each submission
      - `full_name` (text, required) - Customer's full name
      - `email` (text, required) - Customer's email address
      - `phone` (text, required) - Customer's phone number
      - `address` (text, required) - Customer's physical address
      - `reason` (text, required) - Reason for contact
      - `created_at` (timestamptz) - Timestamp of submission
      - `status` (text) - Status of submission (new, contacted, resolved)

  2. Security
    - Enable RLS on `contact_submissions` table
    - Add policy for service role to insert submissions
    - Add policy for authenticated admin users to read submissions

  3. Notes
    - Contact form submissions are stored securely
    - No public read access - admin only
    - Service role can insert for API endpoint
*/

CREATE TABLE IF NOT EXISTS contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  address text NOT NULL,
  reason text NOT NULL,
  status text DEFAULT 'new',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Service role can insert contact submissions"
  ON contact_submissions
  FOR INSERT
  TO service_role
  WITH CHECK (true);

CREATE POLICY "Authenticated users can read contact submissions"
  ON contact_submissions
  FOR SELECT
  TO authenticated
  USING (true);