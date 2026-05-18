import { createServerClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import type { Json } from '@/lib/types/database.types';
import { revalidatePath } from 'next/cache';

export async function getSetting(key: string) {
  const supabase = createServerClient();
  const { data, error } = await supabase
    .from('site_settings')
    .select('value')
    .eq('key', key)
    .single();
  if (error) return null;
  return data?.value;
}

export async function getAllSettings() {
  const supabase = createServerClient();
  const { data, error } = await supabase.from('site_settings').select('*');
  if (error) throw error;
  const settings: Record<string, Json> = {};
  (data ?? []).forEach((s) => {
    settings[s.key] = s.value;
  });
  return settings;
}

export async function updateSetting(key: string, value: Json) {
  'use server';
  const supabase = createAdminClient();
  const { error } = await supabase
    .from('site_settings')
    .upsert({ key, value, updated_at: new Date().toISOString() } as any);
  if (error) throw error;
  revalidatePath('/', 'layout');
}
