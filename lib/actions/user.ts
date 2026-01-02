'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';

export async function getUserProfile() {
  const supabase = await createClient();
  
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  
  if (authError || !user) {
    return { error: 'Not authenticated' };
  }

  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single();

  if (error) {
    return { error: error.message };
  }

  return { data };
}

export async function deleteAllUserData() {
  const supabase = await createClient();
  
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  
  if (authError || !user) {
    return { error: 'Not authenticated' };
  }

  // Delete all check-ins
  const { error: checkinError } = await supabase
    .from('checkins')
    .delete()
    .eq('user_id', user.id);

  if (checkinError) {
    return { error: 'Failed to delete check-ins: ' + checkinError.message };
  }

  // Delete all journal entries
  const { error: journalError } = await supabase
    .from('journal_entries')
    .delete()
    .eq('user_id', user.id);

  if (journalError) {
    return { error: 'Failed to delete journal entries: ' + journalError.message };
  }

  revalidatePath('/dashboard');
  revalidatePath('/journal');
  revalidatePath('/settings');
  
  return { success: true };
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  revalidatePath('/', 'layout');
}
