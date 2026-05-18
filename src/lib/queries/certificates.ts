import { createServerClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import type { CertificateLocale } from '@/lib/types/app.types';
import type { Database } from '@/lib/types/database.types';
import { revalidatePath } from 'next/cache';

type CertRow = Database['public']['Tables']['certificates']['Row'];

function mapCertLocale(c: CertRow, locale: string): CertificateLocale {
  return {
    id: c.id,
    order_index: c.order_index,
    category: c.category,
    name: locale === 'id' ? c.name_id : (c.name_en ?? c.name_id),
    issuer: c.issuer,
    issuer_color: c.issuer_color,
    date_issued: c.date_issued,
    has_expiry: c.has_expiry,
    expiry_date: c.expiry_date,
    credential_id: c.credential_id,
    verify_url: c.verify_url,
    description: locale === 'id' ? c.desc_id : c.desc_en,
    skills_covered: c.skills_covered ?? [],
    certificate_image: c.certificate_image,
  };
}

export async function getAllCertificates(locale: string) {
  const supabase = createServerClient();
  const { data, error } = await supabase
    .from('certificates')
    .select('*')
    .order('order_index');
  if (error) throw error;
  return (data ?? []).map((c) => mapCertLocale(c, locale));
}

export async function getAllCertificatesRaw() {
  const supabase = createServerClient();
  const { data, error } = await supabase.from('certificates').select('*').order('order_index');
  if (error) throw error;
  return data ?? [];
}

export async function createCertificate(formData: Database['public']['Tables']['certificates']['Insert']) {
  'use server';
  const supabase = createAdminClient();
  const { data, error } = await supabase.from('certificates').insert(formData as any).select().single();
  if (error) throw error;
  revalidatePath('/[locale]/certificates', 'page');
  return data;
}

export async function updateCertificate(id: string, formData: Database['public']['Tables']['certificates']['Update']) {
  'use server';
  const supabase = createAdminClient();
  const { error } = await supabase.from('certificates').update(formData as any).eq('id', id);
  if (error) throw error;
  revalidatePath('/[locale]/certificates', 'page');
}

export async function deleteCertificate(id: string) {
  'use server';
  const supabase = createAdminClient();
  const { error } = await supabase.from('certificates').delete().eq('id', id);
  if (error) throw error;
  revalidatePath('/[locale]/certificates', 'page');
}
