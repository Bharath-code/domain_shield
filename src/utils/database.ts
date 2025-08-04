import type { ApiError, WaitlistContact } from '../types';
import { supabase } from './supabase';

/**
 * Add a new contact to the waitlist
 */
export async function addContact(
    email: string,
    source: WaitlistContact['source'] = 'hero'
): Promise<{ data: WaitlistContact | null; error: ApiError | null }> {
    try {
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
            // Handle unique constraint violation (duplicate email)
            if (error.code === '23505') {
                return {
                    data: null,
                    error: {
                        message: 'This email is already on our waitlist',
                        code: 'EMAIL_EXISTS',
                    },
                };
            }

            return {
                data: null,
                error: {
                    message: 'Failed to add email to waitlist',
                    code: 'INSERT_ERROR',
                    details: error,
                },
            };
        }

        return { data, error: null };
    } catch (err) {
        return {
            data: null,
            error: {
                message: 'Unexpected database error',
                code: 'UNKNOWN_ERROR',
                details: err,
            },
        };
    }
}

/**
 * Check if an email already exists in the waitlist
 */
export async function emailExists(email: string): Promise<boolean> {
    try {
        const { data, error } = await supabase
            .from('waitlist_contacts')
            .select('id')
            .eq('email', email.toLowerCase().trim())
            .single();

        return !error && !!data;
    } catch {
        return false;
    }
}

/**
 * Get contact by email
 */
export async function getContactByEmail(
    email: string
): Promise<WaitlistContact | null> {
    try {
        const { data, error } = await supabase
            .from('waitlist_contacts')
            .select('*')
            .eq('email', email.toLowerCase().trim())
            .single();

        return error ? null : data;
    } catch {
        return null;
    }
}

/**
 * Get waitlist statistics
 */
export async function getStats(): Promise<{
    total: number;
    today: number;
    thisWeek: number;
    bySource: Record<string, number>;
    recentSignups: WaitlistContact[];
}> {
    try {
        // Get total count
        const { count: total } = await supabase
            .from('waitlist_contacts')
            .select('*', { count: 'exact', head: true });

        // Get today's count
        const today = new Date();
        const todayStart = new Date(
            today.getFullYear(),
            today.getMonth(),
            today.getDate()
        );
        const { count: todayCount } = await supabase
            .from('waitlist_contacts')
            .select('*', { count: 'exact', head: true })
            .gte('created_at', todayStart.toISOString());

        // Get this week's count
        const weekStart = new Date(today);
        weekStart.setDate(today.getDate() - today.getDay());
        weekStart.setHours(0, 0, 0, 0);
        const { count: weekCount } = await supabase
            .from('waitlist_contacts')
            .select('*', { count: 'exact', head: true })
            .gte('created_at', weekStart.toISOString());

        // Get count by source
        const { data: sourceData } = await supabase
            .from('waitlist_contacts')
            .select('source');

        const bySource: Record<string, number> = {};
        sourceData?.forEach((item) => {
            const source = item.source || 'unknown';
            bySource[source] = (bySource[source] || 0) + 1;
        });

        // Get recent signups (last 10)
        const { data: recentSignups } = await supabase
            .from('waitlist_contacts')
            .select('*')
            .order('created_at', { ascending: false })
            .limit(10);

        return {
            total: total || 0,
            today: todayCount || 0,
            thisWeek: weekCount || 0,
            bySource,
            recentSignups: recentSignups || [],
        };
    } catch (error) {
        console.error('Error fetching waitlist stats:', error);
        return {
            total: 0,
            today: 0,
            thisWeek: 0,
            bySource: {},
            recentSignups: [],
        };
    }
}

/**
 * Get contacts with pagination
 */
export async function getContacts(
    page: number = 1,
    limit: number = 50,
    source?: string
): Promise<{
    data: WaitlistContact[];
    total: number;
    hasMore: boolean;
}> {
    try {
        const offset = (page - 1) * limit;

        let query = supabase
            .from('waitlist_contacts')
            .select('*', { count: 'exact' })
            .order('created_at', { ascending: false })
            .range(offset, offset + limit - 1);

        if (source) {
            query = query.eq('source', source);
        }

        const { data, error, count } = await query;

        if (error) {
            throw error;
        }

        return {
            data: data || [],
            total: count || 0,
            hasMore: (count || 0) > offset + limit,
        };
    } catch (error) {
        console.error('Error fetching contacts:', error);
        return {
            data: [],
            total: 0,
            hasMore: false,
        };
    }
}

/**
 * Update contact source (for analytics)
 */
export async function updateContactSource(
    email: string,
    newSource: WaitlistContact['source']
): Promise<boolean> {
    try {
        const { error } = await supabase
            .from('waitlist_contacts')
            .update({ source: newSource })
            .eq('email', email.toLowerCase().trim());

        return !error;
    } catch {
        return false;
    }
}

/**
 * Delete contact (for GDPR compliance)
 */
export async function deleteContact(email: string): Promise<boolean> {
    try {
        const { error } = await supabase
            .from('waitlist_contacts')
            .delete()
            .eq('email', email.toLowerCase().trim());

        return !error;
    } catch {
        return false;
    }
}

/**
 * Export contacts (for admin use)
 */
export async function exportContacts(): Promise<WaitlistContact[]> {
    try {
        const { data, error } = await supabase
            .from('waitlist_contacts')
            .select('*')
            .order('created_at', { ascending: false });

        return error ? [] : data || [];
    } catch {
        return [];
    }
}

/**
 * Real-time subscription for waitlist updates
 */
export function subscribeToWaitlistUpdates(
    callback: (payload: any) => void
): () => void {
    const subscription = supabase
        .channel('waitlist_changes')
        .on(
            'postgres_changes',
            {
                event: '*',
                schema: 'public',
                table: 'waitlist_contacts',
            },
            callback
        )
        .subscribe();

    // Return unsubscribe function
    return () => {
        supabase.removeChannel(subscription);
    };
}

/**
 * Import contacts from CSV data
 */
export async function importContacts(
    contacts: Array<{ email: string; source?: string }>
): Promise<{
    success: number;
    failed: number;
    errors: Array<{ email: string; error: string }>;
}> {
    const results = {
        success: 0,
        failed: 0,
        errors: [] as Array<{ email: string; error: string }>,
    };

    for (const contact of contacts) {
        const { error } = await addContact(
            contact.email,
            (contact.source as WaitlistContact['source']) || 'import'
        );

        if (error) {
            results.failed++;
            results.errors.push({
                email: contact.email,
                error: error.message,
            });
        } else {
            results.success++;
        }
    }

    return results;
}

/**
 * Bulk update sources
 */
export async function updateSources(
    updates: Array<{ email: string; source: WaitlistContact['source'] }>
): Promise<{ success: number; failed: number }> {
    let success = 0;
    let failed = 0;

    for (const update of updates) {
        const result = await updateContactSource(update.email, update.source);

        if (result) {
            success++;
        } else {
            failed++;
        }
    }

    return { success, failed };
}