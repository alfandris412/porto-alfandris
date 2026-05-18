'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import TransitionLink from '@/components/ui/TransitionLink';
import GlassCard from '@/components/ui/GlassCard';
import type { ProjectLocale, SkillLocale } from '@/lib/types/app.types';

interface Props {
  locale: string;
  featuredProjects: ProjectLocale[];
  skills: SkillLocale[];
  settings: Record<string, any>;
}

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

export default function HomeClient({ locale, featuredProjects, skills, settings }: Props) {
  const t = useTranslations('hero');
  const tProj = useTranslations('projects');
  const tSkills = useTranslations('skills');
  const tCommon = useTranslations('common');

  const bio = settings?.hero_bio;
  const bioText = bio ? (locale === 'id' ? (bio as any).id : (bio as any).en) : null;
  const mastered = skills.filter((s) => s.type === 'mastered');

  return (
    <div className="relative">
      {/* ═══════════════ HERO SECTION ═══════════════ */}
      <section className="section-container min-h-[90vh] flex flex-col justify-center py-20">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="max-w-4xl"
        >
          {/* Greeting */}
          <motion.p
            variants={fadeUp}
            className="text-sm font-mono tracking-widest uppercase mb-4"
            style={{ color: 'var(--lime)' }}
          >
            {t('greeting')}
          </motion.p>

          {/* Name */}
          <motion.h1
            variants={fadeUp}
            className="text-display-lg font-bold tracking-tight mb-4"
            style={{ color: 'var(--text-primary)' }}
          >
            {t('name')}
            <span className="text-gradient">.</span>
          </motion.h1>

          {/* Role */}
          <motion.p
            variants={fadeUp}
            className="text-display-sm font-semibold mb-6"
            style={{ color: 'var(--text-secondary)' }}
          >
            {t('role')}
          </motion.p>

          {/* Tagline */}
          <motion.p
            variants={fadeUp}
            className="text-lg max-w-xl mb-10 leading-relaxed"
            style={{ color: 'var(--text-muted)' }}
          >
            {bioText || t('tagline')}
          </motion.p>

          {/* CTAs */}
          <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
            <TransitionLink href={`/${locale}/projects`} className="btn-lime">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
              </svg>
              {t('cta_projects')}
            </TransitionLink>
            <TransitionLink href={`/${locale}/contact`} className="btn-ghost">
              {t('cta_contact')}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </TransitionLink>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
            {t('scroll')}
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-5 h-8 rounded-full border-2 flex justify-center pt-1.5"
            style={{ borderColor: 'var(--surface-border)' }}
          >
            <div className="w-1 h-2 rounded-full" style={{ backgroundColor: 'var(--lime)' }} />
          </motion.div>
        </motion.div>
      </section>

      {/* ═══════════════ FEATURED PROJECTS ═══════════════ */}
      {featuredProjects.length > 0 && (
        <section className="section-container py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="heading-section">{tProj('featured')}</h2>
                <p className="subtitle-section mt-2">{tProj('subtitle')}</p>
              </div>
              <TransitionLink
                href={`/${locale}/projects`}
                className="btn-ghost text-sm hidden sm:inline-flex"
              >
                {tCommon('view_all')}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </TransitionLink>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProjects.map((project, i) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                >
                  <TransitionLink href={`/${locale}/projects/${project.slug}`}>
                    <GlassCard className="h-full group" padding="lg">
                      {/* Category tag */}
                      <div className="flex items-center justify-between mb-4">
                        <span className="tag">{project.category}</span>
                        <span className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
                          {project.timeline}
                        </span>
                      </div>
                      
                      {/* Title */}
                      <h3 className="text-xl font-bold mb-2 group-hover:text-lime transition-colors"
                          style={{ color: 'var(--text-primary)' }}>
                        {project.name}
                      </h3>
                      
                      {/* Subtitle */}
                      <p className="text-sm mb-4" style={{ color: 'var(--text-secondary)' }}>
                        {project.subtitle}
                      </p>
                      
                      {/* Description */}
                      <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--text-muted)' }}>
                        {project.shortDesc}
                      </p>
                      
                      {/* Tech tags */}
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech_tags.slice(0, 4).map((tag) => (
                          <span
                            key={tag.name}
                            className="text-[10px] px-2 py-0.5 rounded-full font-medium"
                            style={{
                              backgroundColor: `${tag.color}15`,
                              color: tag.color,
                            }}
                          >
                            {tag.name}
                          </span>
                        ))}
                        {project.tech_tags.length > 4 && (
                          <span className="text-[10px] px-2 py-0.5 rounded-full"
                                style={{ color: 'var(--text-muted)' }}>
                            +{project.tech_tags.length - 4}
                          </span>
                        )}
                      </div>
                    </GlassCard>
                  </TransitionLink>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>
      )}

      {/* ═══════════════ SKILLS PREVIEW ═══════════════ */}
      {mastered.length > 0 && (
        <section className="py-24" style={{ backgroundColor: 'var(--section-alt)' }}>
          <div className="section-container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center justify-between mb-12">
                <div>
                  <h2 className="heading-section">{tSkills('title')}</h2>
                  <p className="subtitle-section mt-2">{tSkills('subtitle')}</p>
                </div>
                <TransitionLink
                  href={`/${locale}/skills`}
                  className="btn-ghost text-sm hidden sm:inline-flex"
                >
                  {tCommon('view_all')}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </TransitionLink>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {mastered.slice(0, 8).map((skill, i) => (
                  <motion.div
                    key={skill.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05, duration: 0.4 }}
                  >
                    <GlassCard className="text-center group" padding="md">
                      <div
                        className="w-10 h-10 rounded-xl mx-auto mb-3 flex items-center justify-center text-lg font-bold"
                        style={{ backgroundColor: `${skill.color}20`, color: skill.color }}
                      >
                        {skill.name.charAt(0)}
                      </div>
                      <h4 className="text-sm font-semibold mb-1 group-hover:text-lime transition-colors"
                          style={{ color: 'var(--text-primary)' }}>
                        {skill.name}
                      </h4>
                      <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                        {skill.experience}
                      </p>
                    </GlassCard>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* ═══════════════ CTA SECTION ═══════════════ */}
      <section className="section-container py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-display font-bold mb-6" style={{ color: 'var(--text-primary)' }}>
            {locale === 'id' ? 'Ada proyek menarik?' : 'Got an interesting project?'}
          </h2>
          <p className="text-lg mb-10 max-w-lg mx-auto" style={{ color: 'var(--text-secondary)' }}>
            {locale === 'id'
              ? 'Saya selalu terbuka untuk berdiskusi tentang proyek baru, ide kreatif, atau kolaborasi.'
              : "I'm always open to discussing new projects, creative ideas, or collaboration opportunities."}
          </p>
          <TransitionLink href={`/${locale}/contact`} className="btn-lime text-base px-8 py-4">
            {locale === 'id' ? 'Mulai Pembicaraan' : "Let's Talk"}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </TransitionLink>
        </motion.div>
      </section>
    </div>
  );
}
