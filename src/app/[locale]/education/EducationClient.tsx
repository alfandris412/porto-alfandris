'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslations } from 'next-intl';
import GlassCard from '@/components/ui/GlassCard';
import type { EducationLocale } from '@/lib/types/app.types';

interface Props { locale: string; education: EducationLocale[] }

export default function EducationClient({ locale, education }: Props) {
  const t = useTranslations('education');
  const [expanded, setExpanded] = useState<string | null>(education[0]?.id ?? null);

  return (
    <div className="section-container py-16">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <h1 className="heading-section mb-4">{t('title')}</h1>
        <p className="subtitle-section mb-12">{t('subtitle')}</p>

        <div className="max-w-3xl mx-auto space-y-6">
          {education.map((edu, i) => (
            <motion.div key={edu.id}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.5 }}>
              <GlassCard padding="lg" hover={false}>
                {/* Header — clickable to expand */}
                <button onClick={() => setExpanded(expanded === edu.id ? null : edu.id)}
                        className="w-full text-left">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        {edu.level && <span className="tag text-[10px]">{edu.level}</span>}
                        <span className="text-[10px] px-2 py-0.5 rounded-full font-medium"
                              style={{
                                backgroundColor: edu.status === 'ongoing' ? 'rgba(34,197,94,0.15)' : 'rgba(59,130,246,0.15)',
                                color: edu.status === 'ongoing' ? '#22C55E' : '#3B82F6',
                              }}>
                          {t(edu.status as any)}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>{edu.institution}</h3>
                      <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>{edu.degree}</p>
                      <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
                        {edu.period_start} — {edu.period_end} · {edu.location}
                      </p>
                    </div>
                    <motion.svg animate={{ rotate: expanded === edu.id ? 180 : 0 }}
                      width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                      strokeWidth="2" style={{ color: 'var(--text-muted)', flexShrink: 0, marginTop: 4 }}>
                      <path d="M6 9l6 6 6-6" />
                    </motion.svg>
                  </div>
                </button>

                {/* Expandable Content */}
                <AnimatePresence>
                  {expanded === edu.id && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}
                      className="overflow-hidden">
                      <div className="pt-6 mt-6 space-y-6" style={{ borderTop: '1px solid var(--surface-border)' }}>
                        {/* Achievements */}
                        {edu.achievements.length > 0 && (
                          <div>
                            <h4 className="text-sm font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>
                              {t('achievements')}
                            </h4>
                            <div className="space-y-2">
                              {edu.achievements.map((a, j) => (
                                <div key={j} className="flex items-start gap-2 text-sm"
                                     style={{ color: 'var(--text-secondary)' }}>
                                  <span>{a.icon}</span>
                                  <span>{a.text}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Courses */}
                        {edu.courses.length > 0 && (
                          <div>
                            <h4 className="text-sm font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>
                              {t('courses')}
                            </h4>
                            <div className="flex flex-wrap gap-2">
                              {edu.courses.map((c, j) => (
                                <span key={j} className="tag text-[10px]">{c.name}</span>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Activities */}
                        {edu.activities.length > 0 && (
                          <div>
                            <h4 className="text-sm font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>
                              {t('activities')}
                            </h4>
                            <ul className="space-y-1.5">
                              {edu.activities.map((a, j) => (
                                <li key={j} className="text-sm flex items-start gap-2"
                                    style={{ color: 'var(--text-secondary)' }}>
                                  <span style={{ color: 'var(--lime)' }}>▸</span> {a.text}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {education.length === 0 && (
          <div className="text-center py-20" style={{ color: 'var(--text-muted)' }}>
            {locale === 'id' ? 'Belum ada data pendidikan.' : 'No education data yet.'}
          </div>
        )}
      </motion.div>
    </div>
  );
}
