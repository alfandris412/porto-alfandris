'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslations } from 'next-intl';
import TransitionLink from '@/components/ui/TransitionLink';
import GlassCard from '@/components/ui/GlassCard';
import { cn } from '@/lib/utils/cn';
import type { ProjectLocale } from '@/lib/types/app.types';

interface Props {
  locale: string;
  projects: ProjectLocale[];
}

const categories = ['all', 'fullstack', 'frontend', 'backend', 'mobile', 'ai'] as const;

export default function ProjectsClient({ locale, projects }: Props) {
  const t = useTranslations('projects');
  const [filter, setFilter] = useState<string>('all');

  const filtered = filter === 'all' ? projects : projects.filter((p) => p.category === filter);
  const statusLabel = (s: string) => t(`status_${s}` as any);
  const statusColor = (s: string) => {
    if (s === 'completed') return '#22C55E';
    if (s === 'in_progress') return '#F59E0B';
    return '#3B82F6';
  };

  return (
    <div className="section-container py-16">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <h1 className="heading-section mb-4">{t('title')}</h1>
        <p className="subtitle-section mb-12">{t('subtitle')}</p>

        {/* Filter */}
        <div className="flex gap-2 mb-10 overflow-x-auto pb-2">
          {categories.map((cat) => {
            const count = cat === 'all' ? projects.length : projects.filter((p) => p.category === cat).length;
            if (cat !== 'all' && count === 0) return null;
            return (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={cn(
                  'px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 whitespace-nowrap',
                )}
                style={{
                  backgroundColor: filter === cat ? 'var(--lime)' : 'transparent',
                  color: filter === cat ? 'var(--lime-text)' : 'var(--text-secondary)',
                  border: filter === cat ? 'none' : '1px solid var(--surface-border)',
                }}
              >
                {cat === 'all' ? t('all') : cat}
              </button>
            );
          })}
        </div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
              >
                <TransitionLink href={`/${locale}/projects/${project.slug}`}>
                  <GlassCard className="h-full group" padding="lg">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <span className="tag">{project.category}</span>
                        <span
                          className="text-[10px] px-2 py-0.5 rounded-full font-medium"
                          style={{ backgroundColor: `${statusColor(project.status)}20`, color: statusColor(project.status) }}
                        >
                          {statusLabel(project.status)}
                        </span>
                      </div>
                      {project.featured && (
                        <span className="text-xs font-medium" style={{ color: 'var(--lime)' }}>★ {t('featured')}</span>
                      )}
                    </div>

                    <h3 className="text-xl font-bold mb-2 group-hover:text-lime transition-colors"
                        style={{ color: 'var(--text-primary)' }}>
                      {project.name}
                    </h3>

                    <p className="text-sm mb-2" style={{ color: 'var(--text-secondary)' }}>
                      {project.subtitle}
                    </p>

                    <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--text-muted)' }}>
                      {project.shortDesc}
                    </p>

                    <div className="flex items-center justify-between">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech_tags.slice(0, 4).map((tag) => (
                          <span
                            key={tag.name}
                            className="text-[10px] px-2 py-0.5 rounded-full font-medium"
                            style={{ backgroundColor: `${tag.color}15`, color: tag.color }}
                          >
                            {tag.name}
                          </span>
                        ))}
                      </div>
                      <span className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
                        {project.timeline}
                      </span>
                    </div>

                    {/* Hover indicator */}
                    <div className="mt-4 flex items-center gap-2 text-sm font-medium opacity-0 
                                    group-hover:opacity-100 transition-opacity duration-300"
                         style={{ color: 'var(--lime)' }}>
                      {t('view_project')}
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </div>
                  </GlassCard>
                </TransitionLink>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="text-center py-20" style={{ color: 'var(--text-muted)' }}>
            {locale === 'id' ? 'Belum ada proyek di kategori ini.' : 'No projects in this category yet.'}
          </div>
        )}
      </motion.div>
    </div>
  );
}
