
import { supabase } from './supabaseClient';
import { JournalEntry, UserSubscription } from './types';

export const saveJournalEntry = async (userId: string, entry: JournalEntry) => {
    const { data, error } = await supabase
        .from('journal')
        .insert([{
            user_id: userId,
            content: entry.content,
            prompt: entry.prompt,
            created_at: entry.date // Use entry date as created_at or use current timestamp
        }]);

    if (error) throw error;
    return data;
};

export const getJournalEntries = async (userId: string) => {
    const { data, error } = await supabase
        .from('journal')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

    if (error) throw error;
    return data as JournalEntry[];
};

export const updateSubscription = async (userId: string, sub: UserSubscription) => {
    const { data, error } = await supabase
        .from('profiles')
        .upsert({
            id: userId,
            tier: sub.tier,
            streak_count: sub.streakCount,
            last_reflection_date: sub.lastReflectionDate,
            widget_style: sub.widgetStyle
        });

    if (error) throw error;
    return data;
};

export const getProfile = async (userId: string) => {
    const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .maybeSingle();

    if (error) throw error;
    return data;
};
