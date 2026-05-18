import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import EducationClient from './EducationClient';

interface Props { params: { locale: string } }

export async function generateMetadata({ params: { locale } }: Props) {
  const t = await getTranslations({ locale, namespace: 'education' });
  return { title: t('title') };
}

export default async function EducationPage({ params: { locale } }: Props) {
  unstable_setRequestLocale(locale);
  let education: any[] = [];
  try {
    const { getAllEducation } = await import('@/lib/queries/education');
    education = await getAllEducation(locale);
  } catch {}
  return <EducationClient locale={locale} education={education} />;
}
