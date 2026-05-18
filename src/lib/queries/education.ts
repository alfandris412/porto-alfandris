import { createServerClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import type { EducationLocale } from '@/lib/types/app.types';
import type { Database } from '@/lib/types/database.types';
import { revalidatePath } from 'next/cache';

type EduRow = Database['public']['Tables']['education']['Row'];

function mapEduLocale(e: EduRow, locale: string): EducationLocale {
  return {
    id: e.id,
    order_index: e.order_index,
    institution: e.institution,
    degree: locale === 'id' ? e.degree_id : e.degree_en,
    level: e.level,
    period_start: e.period_start,
    period_end: e.period_end,
    status: e.status,
    location: e.location,
    gpa: e.gpa,
    logo_url: e.logo_url,
    courses: (e.courses ?? []).map((c: { name_id: string; name_en: string }) => ({
      name: locale === 'id' ? c.name_id : c.name_en,
    })),
    achievements: (e.achievements ?? []).map((a: { icon: string; text_id: string; text_en: string }) => ({
      icon: a.icon,
      text: locale === 'id' ? a.text_id : a.text_en,
    })),
    thesis: e.thesis
      ? {
          title: (e.thesis as Record<string, string>).title,
          description: locale === 'id' ? (e.thesis as Record<string, string>).desc_id : (e.thesis as Record<string, string>).desc_en,
          tech: (e.thesis as Record<string, string[]>).tech,
        }
      : {},
    activities: (e.activities ?? []).map((a: { text_id: string; text_en: string }) => ({
      text: locale === 'id' ? a.text_id : a.text_en,
    })),
  };
}

export async function getAllEducation(locale: string) {
  const supabase = createServerClient();
  const { data, error } = await supabase.from('education').select('*').order('order_index');
  if (error) throw error;
  return (data ?? []).map((e) => mapEduLocale(e, locale));
}

export async function getAllEducationRaw() {
  const supabase = createServerClient();
  const { data, error } = await supabase.from('education').select('*').order('order_index');
  if (error) throw error;
  return data ?? [];
}

export async function updateEducation(id: string, formData: Database['public']['Tables']['education']['Update']) {
  'use server';
  const supabase = createAdminClient();
  const { error } = await supabase.from('education').update(formData as any).eq('id', id);
  if (error) throw error;
  revalidatePath('/[locale]/education', 'page');
}
