import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import AboutClient from './AboutClient';

interface Props { params: { locale: string } }

export async function generateMetadata({ params: { locale } }: Props) {
  const t = await getTranslations({ locale, namespace: 'about' });
  return { title: t('title') };
}

export default async function AboutPage({ params: { locale } }: Props) {
  unstable_setRequestLocale(locale);
  let settings: Record<string, any> = {};
  try {
    const { getAllSettings } = await import('@/lib/queries/settings');
    settings = await getAllSettings();
  } catch { /* Supabase not connected */ }

  return <AboutClient locale={locale} settings={settings} />;
}
