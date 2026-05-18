import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import ProjectsClient from './ProjectsClient';

interface Props { params: { locale: string } }

export async function generateMetadata({ params: { locale } }: Props) {
  const t = await getTranslations({ locale, namespace: 'projects' });
  return { title: t('title') };
}

export default async function ProjectsPage({ params: { locale } }: Props) {
  unstable_setRequestLocale(locale);
  let projects: any[] = [];
  try {
    const { getAllProjects } = await import('@/lib/queries/projects');
    projects = await getAllProjects(locale);
  } catch {}

  return <ProjectsClient locale={locale} projects={projects} />;
}
