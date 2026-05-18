'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslations } from 'next-intl';
import GlassCard from '@/components/ui/GlassCard';
import { cn } from '@/lib/utils/cn';
import type { SkillLocale } from '@/lib/types/app.types';

interface Props {
  locale: string;
  skills: SkillLocale[];
}

const tabs = ['mastered', 'learning', 'tool'] as const;

export default function SkillsClient({ locale, skills }: Props) {
  const t = useTranslations('skills');
  const [activeTab, setActiveTab] = useState<typeof tabs[number]>('mastered');

  const filtered = skills.filter((s) => s.type === activeTab);
  const tabLabels = {
    mastered: t('tab_mastered'),
    learning: t('tab_learning'),
    tool: t('tab_tools'),
  };

  return (
    <div className="section-container py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="heading-section mb-4">{t('title')}</h1>
        <p className="subtitle-section mb-12">{t('subtitle')}</p>

        {/* Tabs */}
        <div className="flex gap-2 mb-10 overflow-x-auto pb-2">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                'px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 whitespace-nowrap',
                activeTab === tab
                  ? 'text-lime-text shadow-glow'
                  : 'hover:border-lime'
              )}
              style={{
                backgroundColor: activeTab === tab ? 'var(--lime)' : 'transparent',
                color: activeTab === tab ? 'var(--lime-text)' : 'var(--text-secondary)',
                border: activeTab === tab ? 'none' : '1px solid var(--surface-border)',
              }}
            >
              {tabLabels[tab]}
              <span className="ml-2 text-xs opacity-60">
                ({skills.filter((s) => s.type === tab).length})
              </span>
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {filtered.map((skill, i) => (
              <motion.div
                key={skill.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
              >
                <GlassCard padding="lg" className="h-full">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm"
                        style={{ backgroundColor: `${skill.color}20`, color: skill.color }}
                      >
                        {skill.name.charAt(0)}
                      </div>
                      <div>
                        <h3 className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                          {skill.name}
                        </h3>
                        {skill.experience && (
                          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                            {skill.experience}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Proficiency dots */}
                  {activeTab === 'mastered' && (
                    <div className="flex gap-1.5 mb-4">
                      {[1, 2, 3, 4, 5].map((dot) => (
                        <div
                          key={dot}
                          className="w-2 h-2 rounded-full transition-colors"
                          style={{
                            backgroundColor: dot <= skill.proficiency ? skill.color : 'var(--surface-border)',
                          }}
                        />
                      ))}
                    </div>
                  )}

                  {/* Learning progress */}
                  {activeTab === 'learning' && (
                    <div className="mb-4">
                      <span className="text-xs px-2 py-1 rounded-full font-medium"
                            style={{ backgroundColor: `${skill.color}15`, color: skill.color }}>
                        {t(skill.progress as any)}
                      </span>
                    </div>
                  )}

                  {/* Use case / Why learning */}
                  {skill.use_case && (
                    <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                      <span className="font-medium" style={{ color: 'var(--text-secondary)' }}>
                        {activeTab === 'learning' ? t('why_learning') : t('use_case')}:
                      </span>{' '}
                      {activeTab === 'learning' ? skill.why : skill.use_case}
                    </p>
                  )}

                  {/* Learning-specific info */}
                  {activeTab === 'learning' && (skill.resource || skill.timeline) && (
                    <div className="mt-3 pt-3 space-y-1" style={{ borderTop: '1px solid var(--surface-border)' }}>
                      {skill.resource && (
                        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                          📖 {skill.resource}
                        </p>
                      )}
                      {skill.timeline && (
                        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                          ⏱️ {skill.timeline}
                        </p>
                      )}
                    </div>
                  )}
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="text-center py-20" style={{ color: 'var(--text-muted)' }}>
            {locale === 'id' ? 'Belum ada data untuk kategori ini.' : 'No data for this category yet.'}
          </div>
        )}
      </motion.div>
    </div>
  );
}
