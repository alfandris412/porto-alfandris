import { createServerClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import type { ProjectLocale } from '@/lib/types/app.types';
import type { Database } from '@/lib/types/database.types';
import { revalidatePath } from 'next/cache';

type ProjectRow = Database['public']['Tables']['projects']['Row'];

function mapProjectLocale(p: ProjectRow, locale: string): ProjectLocale {
  return {
    id: p.id,
    slug: p.slug,
    order_index: p.order_index,
    featured: p.featured,
    status: p.status,
    category: p.category,
    name: p.name,
    subtitle: locale === 'id' ? p.subtitle_id : p.subtitle_en,
    shortDesc: locale === 'id' ? p.short_desc_id : p.short_desc_en,
    challenge: locale === 'id' ? p.challenge_id : p.challenge_en,
    solution: locale === 'id' ? p.solution_id : p.solution_en,
    outcome: locale === 'id' ? p.outcome_id : p.outcome_en,
    link_official: p.link_official,
    link_demo: p.link_demo,
    link_github: p.link_github,
    role: p.role,
    timeline: p.timeline,
    team_size: p.team_size,
    client: p.client,
    cover_image: p.cover_image,
    screenshots: p.screenshots ?? [],
    tech_tags: p.tech_tags ?? [],
    metrics: p.metrics ?? [],
    build_process: p.build_process ?? [],
    challenges: p.challenges ?? [],
    related_slugs: p.related_slugs ?? [],
    created_at: p.created_at,
    updated_at: p.updated_at,
  };
}

// ─── READ ───
export async function getAllProjects(locale: string) {
  const supabase = createServerClient();
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .order('order_index');
  if (error) throw error;
  return (data ?? []).map((p) => mapProjectLocale(p, locale));
}

export async function getProjectBySlug(slug: string, locale: string) {
  const supabase = createServerClient();
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('slug', slug)
    .single();
  if (error) return null;
  return mapProjectLocale(data, locale);
}

export async function getFeaturedProjects(locale: string) {
  const supabase = createServerClient();
  const { data } = await supabase
    .from('projects')
    .select('*')
    .eq('featured', true)
    .order('order_index')
    .limit(3);
  return (data ?? []).map((p) => mapProjectLocale(p, locale));
}

export async function getAllProjectsRaw() {
  const supabase = createServerClient();
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .order('order_index');
  if (error) throw error;
  return data ?? [];
}

// ─── WRITE ───
export async function createProject(formData: Database['public']['Tables']['projects']['Insert']) {
  'use server';
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from('projects')
    .insert(formData as any)
    .select()
    .single();
  if (error) throw error;
  revalidatePath('/[locale]/projects', 'page');
  return data;
}

export async function updateProject(id: string, formData: Database['public']['Tables']['projects']['Update']) {
  'use server';
  const supabase = createAdminClient();
  const { error } = await supabase
    .from('projects')
    .update(formData as any)
    .eq('id', id);
  if (error) throw error;
  revalidatePath('/[locale]/projects', 'page');
}

export async function deleteProject(id: string) {
  'use server';
  const supabase = createAdminClient();
  const { error } = await supabase
    .from('projects')
    .delete()
    .eq('id', id);
  if (error) throw error;
  revalidatePath('/[locale]/projects', 'page');
}

export async function uploadProjectImage(file: File, projectSlug: string) {
  const supabase = createAdminClient();
  const path = `projects/${projectSlug}/${Date.now()}-${file.name}`;
  const { data, error } = await supabase.storage
    .from('portfolio-media')
    .upload(path, file, { upsert: true });
  if (error) throw error;
  const { data: urlData } = supabase.storage
    .from('portfolio-media')
    .getPublicUrl(data.path);
  return urlData.publicUrl;
}
