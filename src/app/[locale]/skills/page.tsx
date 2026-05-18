import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import SkillsClient from './SkillsClient';

interface Props { params: { locale: string } }

export async function generateMetadata({ params: { locale } }: Props) {
  const t = await getTranslations({ locale, namespace: 'skills' });
  return { title: t('title') };
}

export default async function SkillsPage({ params: { locale } }: Props) {
  unstable_setRequestLocale(locale);
  let skills: any[] = [];
  try {
    const { getAllSkills } = await import('@/lib/queries/skills');
    skills = await getAllSkills(locale);
  } catch {}

  return <SkillsClient locale={locale} skills={skills} />;
}
