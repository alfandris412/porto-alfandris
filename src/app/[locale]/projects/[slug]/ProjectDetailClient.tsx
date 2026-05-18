'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import GlassCard from '@/components/ui/GlassCard';
import BackButton from '@/components/layout/BackButton';
import TransitionLink from '@/components/ui/TransitionLink';
import type { ProjectLocale } from '@/lib/types/app.types';

interface Props {
  project: ProjectLocale;
  relatedProjects: ProjectLocale[];
  locale: string;
}

export default function ProjectDetailClient({ project, relatedProjects, locale }: Props) {
  const t = useTranslations('projects');

  return (
    <div className="section-container py-16">
      <BackButton />

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
                  className="max-w-4xl mx-auto mt-8">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <span className="tag">{project.category}</span>
            <span className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>{project.timeline}</span>
          </div>
          <h1 className="text-display font-bold mb-3" style={{ color: 'var(--text-primary)' }}>{project.name}</h1>
          <p className="text-xl" style={{ color: 'var(--text-secondary)' }}>{project.subtitle}</p>
        </div>

        {/* Meta Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
          {[
            { label: t('role'), value: project.role },
            { label: t('timeline'), value: project.timeline },
            { label: t('team'), value: project.team_size },
            { label: t('client'), value: project.client },
          ].map((m) => (
            <GlassCard key={m.label} padding="md" hover={false}>
              <p className="text-xs mb-1" style={{ color: 'var(--text-muted)' }}>{m.label}</p>
              <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{m.value}</p>
            </GlassCard>
          ))}
        </div>

        {/* Links */}
        <div className="flex flex-wrap gap-3 mb-12">
          {project.link_demo && project.link_demo !== '#' && (
            <a href={project.link_demo} target="_blank" rel="noopener noreferrer" className="btn-lime text-sm">
              {t('live_demo')}
            </a>
          )}
          {project.link_github && project.link_github !== '#' && (
            <a href={project.link_github} target="_blank" rel="noopener noreferrer" className="btn-ghost text-sm">
              {t('source_code')}
            </a>
          )}
          {project.link_official && project.link_official !== '#' && (
            <a href={project.link_official} target="_blank" rel="noopener noreferrer" className="btn-ghost text-sm">
              {t('official_site')}
            </a>
          )}
        </div>

        {/* Description */}
        {project.shortDesc && (
          <GlassCard padding="lg" className="mb-8" hover={false}>
            <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{project.shortDesc}</p>
          </GlassCard>
        )}

        {/* Challenge / Solution / Outcome */}
        {(project.challenge || project.solution || project.outcome) && (
          <div className="space-y-6 mb-12">
            {[
              { title: t('the_challenge'), content: project.challenge, icon: '🎯' },
              { title: t('the_solution'), content: project.solution, icon: '💡' },
              { title: t('the_outcome'), content: project.outcome, icon: '🏆' },
            ].filter(s => s.content).map((s) => (
              <GlassCard key={s.title} padding="lg" hover={false}>
                <h3 className="text-lg font-bold mb-3 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                  <span>{s.icon}</span> {s.title}
                </h3>
                <p className="leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{s.content}</p>
              </GlassCard>
            ))}
          </div>
        )}

        {/* Tech Stack */}
        {project.tech_tags.length > 0 && (
          <div className="mb-12">
            <h3 className="text-lg font-bold mb-4" style={{ color: 'var(--text-primary)' }}>{t('tech_stack')}</h3>
            <div className="flex flex-wrap gap-2">
              {project.tech_tags.map((tag) => (
                <span key={tag.name} className="px-3 py-1.5 rounded-lg text-sm font-medium"
                      style={{ backgroundColor: `${tag.color}15`, color: tag.color, border: `1px solid ${tag.color}30` }}>
                  {tag.name}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Metrics */}
        {project.metrics.length > 0 && (
          <div className="mb-12">
            <h3 className="text-lg font-bold mb-4" style={{ color: 'var(--text-primary)' }}>{t('metrics')}</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {project.metrics.map((m, i) => (
                <GlassCard key={i} padding="md" hover={false} className="text-center">
                  <p className="text-2xl font-bold" style={{ color: 'var(--lime)' }}>
                    {m.value}{m.suffix}
                  </p>
                  <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
                    {locale === 'id' ? m.label_id : m.label_en}
                  </p>
                </GlassCard>
              ))}
            </div>
          </div>
        )}

        {/* Related Projects */}
        {relatedProjects.length > 0 && (
          <div>
            <h3 className="text-lg font-bold mb-4" style={{ color: 'var(--text-primary)' }}>{t('related')}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {relatedProjects.map((rp) => (
                <TransitionLink key={rp.id} href={`/${locale}/projects/${rp.slug}`}>
                  <GlassCard padding="md" className="group">
                    <h4 className="font-semibold group-hover:text-lime transition-colors"
                        style={{ color: 'var(--text-primary)' }}>{rp.name}</h4>
                    <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>{rp.subtitle}</p>
                  </GlassCard>
                </TransitionLink>
              ))}
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
