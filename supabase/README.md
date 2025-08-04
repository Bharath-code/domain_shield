# DomainShield Supabase Setup

This directory contains the database schema and configuration for the DomainShield landing page.

## Database Schema

### Tables

#### `waitlist_contacts`
Stores email addresses from the waitlist signup form.

| Column | Type | Description |
|--------|------|-------------|
| `id` | UUID | Primary key (auto-generated) |
| `email` | TEXT | Email address (unique, not null) |
| `source` | TEXT | Source of signup (hero, footer, modal, pricing) |
| `created_at` | TIMESTAMPTZ | When the contact was created |
| `updated_at` | TIMESTAMPTZ | When the contact was last updated |

### Indexes
- `idx_waitlist_contacts_email` - Fast email lookups
- `idx_waitlist_contacts_created_at` - Analytics queries by date
- `idx_waitlist_contacts_source` - Analytics queries by source

### Row Level Security (RLS)
- **Public Insert Policy**: Allows anyone to add their email to the waitlist
- **Public Read Policy**: Allows checking if an email already exists (for duplicate prevention)

## Setup Instructions

### 1. Create Supabase Project
1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Note your project URL and anon key

### 2. Run Migration
```sql
-- Copy and paste the contents of migrations/001_create_waitlist_table.sql
-- into the Supabase SQL editor and run it
```

### 3. Configure Environment Variables
```bash
# Copy .env.example to .env and fill in your values
PUBLIC_SUPABASE_URL=your_supabase_project_url
PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Test the Setup
```javascript
// Test in the browser console after starting the dev server
import { supabase } from './src/utils/supabase.js';

// Test connection
const { data, error } = await supabase.from('waitlist_contacts').select('count');
console.log('Connection test:', { data, error });

// Test insert
const { data: insertData, error: insertError } = await supabase
  .from('waitlist_contacts')
  .insert([{ email: 'test@example.com', source: 'hero' }]);
console.log('Insert test:', { insertData, insertError });
```

## Security Considerations

1. **Row Level Security**: Enabled on all tables
2. **Public Access**: Only allows inserts and reads (no updates/deletes)
3. **Email Validation**: Client-side validation before database insert
4. **Rate Limiting**: Consider implementing rate limiting for production

## Analytics Integration

The database is designed to work with PostHog analytics:
- `source` field tracks where signups come from
- `created_at` allows time-based analysis
- Indexes support efficient analytics queries

## Backup and Maintenance

1. **Automatic Backups**: Enabled by default in Supabase
2. **Data Export**: Use the `WaitlistDatabase.exportContacts()` utility
3. **GDPR Compliance**: Use `WaitlistDatabase.deleteContact()` for data deletion

## Production Checklist

- [ ] Enable RLS policies
- [ ] Set up proper indexes
- [ ] Configure backup retention
- [ ] Set up monitoring alerts
- [ ] Test rate limiting
- [ ] Verify GDPR compliance features