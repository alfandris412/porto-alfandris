import { createServerClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import type { CourseLocale } from '@/lib/types/app.types';
import type { Database } from '@/lib/types/database.types';
import { revalidatePath } from 'next/cache';

type CourseRow = Database['public']['Tables']['courses']['Row'];

function mapCourseLocale(c: CourseRow, locale: string): CourseLocale {
  return {
    id: c.id,
    order_index: c.order_index,
    name: locale === 'id' ? c.name_id : (c.name_en ?? c.name_id),
    platform: c.platform,
    status: c.status,
    duration: c.duration,
    has_certificate: c.has_certificate,
    resource_url: c.resource_url,
  };
}

export async function getAllCourses(locale: string) {
  const supabase = createServerClient();
  const { data, error } = await supabase.from('courses').select('*').order('order_index');
  if (error) throw error;
  return (data ?? []).map((c) => mapCourseLocale(c, locale));
}

export async function createCourse(formData: Database['public']['Tables']['courses']['Insert']) {
  'use server';
  const supabase = createAdminClient();
  const { data, error } = await supabase.from('courses').insert(formData as any).select().single();
  if (error) throw error;
  revalidatePath('/[locale]/certificates', 'page');
  return data;
}

export async function updateCourse(id: string, formData: Database['public']['Tables']['courses']['Update']) {
  'use server';
  const supabase = createAdminClient();
  const { error } = await supabase.from('courses').update(formData as any).eq('id', id);
  if (error) throw error;
  revalidatePath('/[locale]/certificates', 'page');
}

export async function deleteCourse(id: string) {
  'use server';
  const supabase = createAdminClient();
  const { error } = await supabase.from('courses').delete().eq('id', id);
  if (error) throw error;
  revalidatePath('/[locale]/certificates', 'page');
}
