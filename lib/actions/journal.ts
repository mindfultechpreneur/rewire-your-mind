'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';

export async function createJournalEntry(formData: {
  title: string;
  body: string;
  entry_date: string;
}) {
  const supabase = await createClient();
  
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  
  if (authError || !user) {
    return { error: 'Not authenticated' };
  }

  const { data, error } = await supabase
    .from('journal_entries')
    .insert({
      user_id: user.id,
      ...formData,
    })
    .select()
    .single();

  if (error) {
    return { error: error.message };
  }

  revalidatePath('/journal');
  revalidatePath('/dashboard');
  return { data };
}

export async function updateJournalEntry(id: string, formData: {
  title: string;
  body: string;
  entry_date: string;
}) {
  const supabase = await createClient();
  
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  
  if (authError || !user) {
    return { error: 'Not authenticated' };
  }

  const { data, error } = await supabase
    .from('journal_entries')
    .update(formData)
    .eq('id', id)
    .eq('user_id', user.id)
    .select()
    .single();

  if (error) {
    return { error: error.message };
  }

  revalidatePath('/journal');
  return { data };
}

export async function deleteJournalEntry(id: string) {
  const supabase = await createClient();
  
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  
  if (authError || !user) {
    return { error: 'Not authenticated' };
  }

  const { error } = await supabase
    .from('journal_entries')
    .delete()
    .eq('id', id)
    .eq('user_id', user.id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath('/journal');
  revalidatePath('/dashboard');
  return { success: true };
}

export async function getJournalEntries() {
  const supabase = await createClient();
  
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  
  if (authError || !user) {
    return { error: 'Not authenticated', data: [] };
  }

  // Check if user is premium
  const { data: profile } = await supabase
    .from('profiles')
    .select('is_premium')
    .eq('id', user.id)
    .single();

  const isPremium = profile?.is_premium || false;
  const queryLimit = isPremium ? 1000 : 7;

  const { data, error } = await supabase
    .from('journal_entries')
    .select('*')
    .eq('user_id', user.id)
    .order('entry_date', { ascending: false })
    .limit(queryLimit);

  if (error) {
    return { error: error.message, data: [] };
  }

  return { data: data || [], isPremium };
}

export async function getJournalEntry(id: string) {
  const supabase = await createClient();
  
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  
  if (authError || !user) {
    return { error: 'Not authenticated' };
  }

  const { data, error } = await supabase
    .from('journal_entries')
    .select('*')
    .eq('id', id)
    .eq('user_id', user.id)
    .single();

  if (error) {
    return { error: error.message };
  }

  return { data };
}
