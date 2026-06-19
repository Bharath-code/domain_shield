import { createClient } from '@supabase/supabase-js';
import type { ApiError, WaitlistContact } from '../types';

const supabaseUrl = import.meta.env.PUBLIC_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  if (import.meta.env.DEV) {
    console.warn('Missing Supabase environment variables. Some features may not work.');
  }
  // Use placeholder values for build/development when env vars are missing
  const placeholderUrl = 'https://placeholder.supabase.co';
  const placeholderKey = 'placeholder-key';
}

export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co', 
  supabaseAnonKey || 'placeholder-key'
);

// Database Types
export interface Database {
  public: {
    Tables: {
      waitlist_contacts: {
        Row: WaitlistContact;
        Insert: Omit<WaitlistContact, 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Omit<WaitlistContact, 'id' | 'created_at'>>;
      };
    };
  };
}

/**
 * Capture email for waitlist with comprehensive error handling
 */
export async function captureEmail(
  email: string,
  source: WaitlistContact['source'] = 'hero'
): Promise<{ data: WaitlistContact | null; error: ApiError | null }> {
  try {
    // Import validation and error handling
    const { validateEmailRealtime } = await import('./validation');
    const { handleSupabaseError, createApiError } = await import('./errors');

    // Check if Supabase is properly configured
    if (!import.meta.env.PUBLIC_SUPABASE_URL || !import.meta.env.PUBLIC_SUPABASE_ANON_KEY) {
      if (import.meta.env.DEV) {
        console.warn('Supabase not configured, simulating email capture for development');
      }
      return {
        data: {
          id: 'dev-' + Date.now(),
          email: email.toLowerCase().trim(),
          source,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
        error: null,
      };
    }

    // Validate email format first
    const emailValidation = validateEmailRealtime(email);
    if (!emailValidation.isValid) {
      return {
        data: null,
        error: createApiError('INVALID_EMAIL', emailValidation.errors[0]?.message),
      };
    }

    // Check if email already exists
    const { data: existingContact, error: checkError } = await supabase
      .from('waitlist_contacts')
      .select('*')
      .eq('email', email.toLowerCase().trim())
      .single();

    if (checkError && checkError.code !== 'PGRST116') {
      // PGRST116 is "not found" which is expected for new emails
      return {
        data: null,
        error: handleSupabaseError(checkError),
      };
    }

    if (existingContact) {
      return {
        data: existingContact,
        error: createApiError('EMAIL_EXISTS'),
      };
    }

    // Insert new contact
    const { data, error } = await supabase
      .from('waitlist_contacts')
      .insert([
        {
          email: email.toLowerCase().trim(),
          source,
        },
      ])
      .select()
      .single();

    if (error) {
      return {
        data: null,
        error: handleSupabaseError(error),
      };
    }

    return { data, error: null };
  } catch (err) {
    const { createApiError } = await import('./errors');
    return {
      data: null,
      error: createApiError('UNKNOWN_ERROR', 'Unexpected error occurred', err),
    };
  }
}

/**
 * Get waitlist statistics
 */
export async function getWaitlistStats(): Promise<{
  total: number;
  today: number;
  bySource: Record<string, number>;
}> {
  try {
    // Get total count
    const { count: total } = await supabase
      .from('waitlist_contacts')
      .select('*', { count: 'exact', head: true });

    // Get today's count
    const today = new Date().toISOString().split('T')[0];
    const { count: todayCount } = await supabase
      .from('waitlist_contacts')
      .select('*', { count: 'exact', head: true })
      .gte('created_at', `${today}T00:00:00.000Z`)
      .lt('created_at', `${today}T23:59:59.999Z`);

    // Get count by source
    const { data: sourceData } = await supabase
      .from('waitlist_contacts')
      .select('source')
      .not('source', 'is', null);

    const bySource: Record<string, number> = {};
    sourceData?.forEach((item) => {
      bySource[item.source] = (bySource[item.source] || 0) + 1;
    });

    return {
      total: total || 0,
      today: todayCount || 0,
      bySource,
    };
  } catch (error) {
    console.error('Error fetching waitlist stats:', error);
    return {
      total: 0,
      today: 0,
      bySource: {},
    };
  }
}

/**
 * Validate email format
 */
export function validateEmail(email: string): { isValid: boolean; error?: string } {
  if (!email || typeof email !== 'string') {
    return { isValid: false, error: 'Email is required' };
  }

  const trimmedEmail = email.trim();

  if (trimmedEmail.length === 0) {
    return { isValid: false, error: 'Email cannot be empty' };
  }

  if (trimmedEmail.length > 254) {
    return { isValid: false, error: 'Email is too long' };
  }

  // RFC 5322 compliant email regex (simplified but robust)
  const emailRegex =
    /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;

  if (!emailRegex.test(trimmedEmail)) {
    return { isValid: false, error: 'Please enter a valid email address' };
  }

  // Check for common typos in domains
  const commonDomainTypos = [
    { wrong: 'gmail.co', correct: 'gmail.com' },
    { wrong: 'yahoo.co', correct: 'yahoo.com' },
    { wrong: 'hotmail.co', correct: 'hotmail.com' },
    { wrong: 'outlook.co', correct: 'outlook.com' },
  ];

  const domain = trimmedEmail.split('@')[1];
  const typo = commonDomainTypos.find((t) => domain === t.wrong);
  if (typo) {
    return {
      isValid: false,
      error: `Did you mean ${trimmedEmail.replace(typo.wrong, typo.correct)}?`,
    };
  }

  return { isValid: true };
}
