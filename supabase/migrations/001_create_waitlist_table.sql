-- Create waitlist contacts table
CREATE TABLE IF NOT EXISTS waitlist_contacts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  source TEXT DEFAULT 'hero',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index on email for faster lookups
CREATE INDEX IF NOT EXISTS idx_waitlist_contacts_email ON waitlist_contacts(email);

-- Create index on created_at for analytics queries
CREATE INDEX IF NOT EXISTS idx_waitlist_contacts_created_at ON waitlist_contacts(created_at);

-- Create index on source for analytics
CREATE INDEX IF NOT EXISTS idx_waitlist_contacts_source ON waitlist_contacts(source);

-- Enable Row Level Security
ALTER TABLE waitlist_contacts ENABLE ROW LEVEL SECURITY;

-- Create policy to allow public inserts (for waitlist signup)
CREATE POLICY "Allow public inserts" ON waitlist_contacts
  FOR INSERT WITH CHECK (true);

-- Create policy to allow public reads (for duplicate checking)
CREATE POLICY "Allow public reads" ON waitlist_contacts
  FOR SELECT USING (true);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger to automatically update updated_at
CREATE TRIGGER update_waitlist_contacts_updated_at
  BEFORE UPDATE ON waitlist_contacts
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();