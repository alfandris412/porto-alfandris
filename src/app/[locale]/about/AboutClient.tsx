'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import GlassCard from '@/components/ui/GlassCard';

interface Props {
  locale: string;
  settings: Record<string, any>;
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

export default function AboutClient({ locale, settings }: Props) {
  const t = useTranslations('about');

  const bio = settings?.hero_bio;
  const bioText = bio ? (locale === 'id' ? (bio as any).id : (bio as any).en) : '';
  const availability = settings?.availability as string ?? 'open';

  const statusMap: Record<string, { label: string; color: string }> = {
    open: { label: t('available'), color: '#22C55E' },
    busy: { label: t('busy'), color: '#F59E0B' },
    closed: { label: t('closed'), color: '#EF4444' },
  };

  const status = statusMap[availability] || statusMap.open;

  return (
    <div className="section-container py-16">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        className="max-w-4xl mx-auto"
      >
        {/* Header */}
        <motion.div variants={fadeUp} className="mb-16">
          <h1 className="heading-section mb-4">{t('title')}</h1>
          <p className="subtitle-section">{t('subtitle')}</p>
        </motion.div>

        {/* Availability Badge */}
        <motion.div variants={fadeUp} className="mb-12">
          <GlassCard padding="md" className="inline-flex items-center gap-3">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                    style={{ backgroundColor: status.color }} />
              <span className="relative inline-flex rounded-full h-3 w-3"
                    style={{ backgroundColor: status.color }} />
            </span>
            <span className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
              {status.label}
            </span>
          </GlassCard>
        </motion.div>

        {/* Bio Section */}
        <motion.div variants={fadeUp} className="mb-16">
          <GlassCard padding="lg">
            <h2 className="text-xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>
              {t('story_title')}
            </h2>
            <div className="space-y-4 text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {bioText ? (
                <p>{bioText}</p>
              ) : (
                <>
                  <p>
                    {locale === 'id'
                      ? 'Saya Al Fandris, seorang Junior Web Developer dari Garut, Jawa Barat. Saat ini saya menempuh pendidikan di SMKN 1 Garut jurusan Pengembangan Perangkat Lunak dan Gim (PPLG).'
                      : "I'm Al Fandris, a Junior Web Developer from Garut, West Java. Currently studying Software and Game Development (PPLG) at SMKN 1 Garut."}
                  </p>
                  <p>
                    {locale === 'id'
                      ? 'Perjalanan saya dimulai dari rasa penasaran terhadap cara kerja website, yang kemudian berkembang menjadi passion untuk membangun solusi web yang fungsional. Mulai dari proyek sekolah sederhana hingga kolaborasi proyek enterprise dengan PT GMF AeroAsia.'
                      : 'My journey started from curiosity about how websites work, which grew into a passion for building functional web solutions. From simple school projects to enterprise collaboration with PT GMF AeroAsia.'}
                  </p>
                </>
              )}
            </div>
          </GlassCard>
        </motion.div>

        {/* Philosophy */}
        <motion.div variants={fadeUp}>
          <GlassCard padding="lg">
            <h2 className="text-xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>
              {t('philosophy_title')}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                {
                  icon: '🎯',
                  title: locale === 'id' ? 'Fungsional Dulu' : 'Function First',
                  desc: locale === 'id'
                    ? 'Setiap fitur harus punya tujuan yang jelas dan memberikan nilai bagi pengguna.'
                    : 'Every feature must have a clear purpose and deliver value to users.',
                },
                {
                  icon: '📚',
                  title: locale === 'id' ? 'Terus Belajar' : 'Never Stop Learning',
                  desc: locale === 'id'
                    ? 'Dunia web development bergerak cepat — saya ikut bergerak bersama.'
                    : 'Web development moves fast — I keep pace with it.',
                },
                {
                  icon: '🤝',
                  title: locale === 'id' ? 'Kolaborasi' : 'Collaboration',
                  desc: locale === 'id'
                    ? 'Hasil terbaik lahir dari kerja sama tim dan komunikasi yang baik.'
                    : 'The best results come from teamwork and good communication.',
                },
                {
                  icon: '✨',
                  title: locale === 'id' ? 'Detail Penting' : 'Details Matter',
                  desc: locale === 'id'
                    ? 'Dari penamaan variabel sampai pixel di UI — detail membedakan yang baik dan yang luar biasa.'
                    : 'From variable naming to UI pixels — details distinguish good from great.',
                },
              ].map((item, i) => (
                <div key={i} className="p-4 rounded-xl" style={{ backgroundColor: 'var(--section-alt)' }}>
                  <span className="text-2xl mb-3 block">{item.icon}</span>
                  <h3 className="font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>{item.title}</h3>
                  <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>
      </motion.div>
    </div>
  );
}
