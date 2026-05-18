import { notFound } from 'next/navigation';
import { unstable_setRequestLocale } from 'next-intl/server';
import ProjectDetailClient from './ProjectDetailClient';

interface Props { params: { locale: string; slug: string } }

export async function generateMetadata({ params: { locale, slug } }: Props) {
  try {
    const { getProjectBySlug } = await import('@/lib/queries/projects');
    const project = await getProjectBySlug(slug, locale);
    if (!project) return { title: 'Not Found' };
    return { title: project.name, description: project.shortDesc };
  } catch {
    return { title: 'Project' };
  }
}

export default async function ProjectDetailPage({ params: { locale, slug } }: Props) {
  unstable_setRequestLocale(locale);
  let project = null;
  let relatedProjects: any[] = [];

  try {
    const { getProjectBySlug, getAllProjects } = await import('@/lib/queries/projects');
    project = await getProjectBySlug(slug, locale);
    if (project && project.related_slugs.length > 0) {
      const allProjects = await getAllProjects(locale);
      relatedProjects = allProjects.filter((p) => project!.related_slugs.includes(p.slug));
    }
  } catch {}

  if (!project) notFound();

  return <ProjectDetailClient project={project} relatedProjects={relatedProjects} locale={locale} />;
}
