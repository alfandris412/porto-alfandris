import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import ContactClient from './ContactClient';

interface Props { params: { locale: string } }

export async function generateMetadata({ params: { locale } }: Props) {
  const t = await getTranslations({ locale, namespace: 'contact' });
  return { title: t('title') };
}

export default async function ContactPage({ params: { locale } }: Props) {
  unstable_setRequestLocale(locale);
  let settings: Record<string, any> = {};
  try {
    const { getAllSettings } = await import('@/lib/queries/settings');
    settings = await getAllSettings();
  } catch {}
  return <ContactClient locale={locale} settings={settings} />;
}
