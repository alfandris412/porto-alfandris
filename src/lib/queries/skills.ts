import { createServerClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import type { SkillLocale } from '@/lib/types/app.types';
import type { Database } from '@/lib/types/database.types';
import { revalidatePath } from 'next/cache';

type SkillRow = Database['public']['Tables']['skills']['Row'];

function mapSkillLocale(s: SkillRow, locale: string): SkillLocale {
  return {
    id: s.id,
    order_index: s.order_index,
    type: s.type,
    category: s.category,
    name: s.name,
    experience: s.experience,
    proficiency: s.proficiency,
    confidence: s.confidence,
    use_case: locale === 'id' ? s.use_case_id : s.use_case_en,
    progress: s.progress,
    why: locale === 'id' ? s.why_id : s.why_en,
    resource: s.resource,
    timeline: s.timeline,
    icon_url: s.icon_url,
    color: s.color,
  };
}

export async function getAllSkills(locale: string) {
  const supabase = createServerClient();
  const { data, error } = await supabase
    .from('skills')
    .select('*')
    .order('order_index');
  if (error) throw error;
  return (data ?? []).map((s) => mapSkillLocale(s, locale));
}

export async function getSkillsByType(type: 'mastered' | 'learning' | 'tool', locale: string) {
  const supabase = createServerClient();
  const { data, error } = await supabase
    .from('skills')
    .select('*')
    .eq('type', type)
    .order('order_index');
  if (error) throw error;
  return (data ?? []).map((s) => mapSkillLocale(s, locale));
}

export async function getAllSkillsRaw() {
  const supabase = createServerClient();
  const { data, error } = await supabase
    .from('skills')
    .select('*')
    .order('order_index');
  if (error) throw error;
  return data ?? [];
}

export async function createSkill(formData: Database['public']['Tables']['skills']['Insert']) {
  'use server';
  const supabase = createAdminClient();
  const { data, error } = await supabase.from('skills').insert(formData as any).select().single();
  if (error) throw error;
  revalidatePath('/[locale]/skills', 'page');
  return data;
}

export async function updateSkill(id: string, formData: Database['public']['Tables']['skills']['Update']) {
  'use server';
  const supabase = createAdminClient();
  const { error } = await supabase.from('skills').update(formData as any).eq('id', id);
  if (error) throw error;
  revalidatePath('/[locale]/skills', 'page');
}

export async function deleteSkill(id: string) {
  'use server';
  const supabase = createAdminClient();
  const { error } = await supabase.from('skills').delete().eq('id', id);
  if (error) throw error;
  revalidatePath('/[locale]/skills', 'page');
}
