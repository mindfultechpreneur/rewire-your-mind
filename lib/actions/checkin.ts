'use server';

import { createClient } from '@/lib/supabase/server';
import { getTodayInToronto } from '@/lib/utils';
import { revalidatePath } from 'next/cache';

export async function submitCheckin(formData: {
  urge_intensity: number;
  mood: string;
  deads_delay: boolean;
  deads_escape: boolean;
  deads_accept: boolean;
  deads_dispute: boolean;
  deads_substitute: boolean;
  notes: string;
}) {
  const supabase = await createClient();
  
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  
  if (authError || !user) {
    return { error: 'Not authenticated' };
  }

  const today = getTodayInToronto();

  const { data, error } = await supabase
    .from('checkins')
    .upsert({
      user_id: user.id,
      checkin_date: today,
      ...formData,
    }, {
      onConflict: 'user_id,checkin_date'
    })
    .select()
    .single();

  if (error) {
    return { error: error.message };
  }

  revalidatePath('/dashboard');
  revalidatePath('/checkin');
  return { data };
}

export async function getTodayCheckin() {
  const supabase = await createClient();
  
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  
  if (authError || !user) {
    return { error: 'Not authenticated' };
  }

  const today = getTodayInToronto();

  const { data, error } = await supabase
    .from('checkins')
    .select('*')
    .eq('user_id', user.id)
    .eq('checkin_date', today)
    .maybeSingle();

  if (error) {
    return { error: error.message };
  }

  return { data };
}

export async function getRecentCheckins(limit: number = 7) {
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
  const queryLimit = isPremium ? 1000 : limit;

  const { data, error } = await supabase
    .from('checkins')
    .select('checkin_date')
    .eq('user_id', user.id)
    .order('checkin_date', { ascending: false })
    .limit(queryLimit);

  if (error) {
    return { error: error.message, data: [] };
  }

  return { data: data || [], isPremium };
}
