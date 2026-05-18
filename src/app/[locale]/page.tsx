import { unstable_setRequestLocale } from 'next-intl/server';
import HomeClient from './HomeClient';

interface Props {
  params: { locale: string };
}

export default async function HomePage({ params: { locale } }: Props) {
  unstable_setRequestLocale(locale);
  
  // Try to fetch data, fallback to empty arrays if Supabase not connected
  let featuredProjects: any[] = [];
  let skills: any[] = [];
  let settings: Record<string, any> = {};

  try {
    const { getFeaturedProjects } = await import('@/lib/queries/projects');
    const { getAllSkills } = await import('@/lib/queries/skills');
    const { getAllSettings } = await import('@/lib/queries/settings');
    
    featuredProjects = await getFeaturedProjects(locale);
    skills = await getAllSkills(locale);
    settings = await getAllSettings();
  } catch {
    // Supabase not connected — show with empty data
  }

  return (
    <HomeClient
      locale={locale}
      featuredProjects={featuredProjects}
      skills={skills}
      settings={settings}
    />
  );
}
