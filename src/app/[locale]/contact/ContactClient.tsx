'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import GlassCard from '@/components/ui/GlassCard';

interface Props { locale: string; settings: Record<string, any> }

export default function ContactClient({ locale, settings }: Props) {
  const t = useTranslations('contact');
  const email = (settings?.contact_email as string) ?? 'alfandris.04@gmail.com';
  const social = (settings?.social_links as Record<string, string>) ?? {};

  const socialItems = [
    { name: 'GitHub', href: social.github || '#', icon: '🐙' },
    { name: 'LinkedIn', href: social.linkedin || '#', icon: '💼' },
    { name: 'Instagram', href: social.instagram || '#', icon: '📸' },
  ];

  return (
    <div className="section-container py-16">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
                  className="max-w-2xl mx-auto">
        <h1 className="heading-section mb-4">{t('title')}</h1>
        <p className="subtitle-section mb-12">{t('subtitle')}</p>

        {/* Email CTA */}
        <GlassCard padding="lg" className="mb-8 text-center">
          <p className="text-sm mb-4" style={{ color: 'var(--text-muted)' }}>
            {locale === 'id' ? 'Kirim email langsung ke' : 'Send an email directly to'}
          </p>
          <a href={`mailto:${email}`}
             className="text-xl font-bold hover:text-lime transition-colors"
             style={{ color: 'var(--lime)' }}>
            {email}
          </a>
        </GlassCard>

        {/* Social Links */}
        <div className="mb-8">
          <p className="text-sm font-medium mb-4" style={{ color: 'var(--text-secondary)' }}>
            {t('or_reach')}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {socialItems.map((item) => (
              <a key={item.name} href={item.href} target="_blank" rel="noopener noreferrer">
                <GlassCard padding="md" className="text-center group">
                  <span className="text-2xl mb-2 block">{item.icon}</span>
                  <span className="text-sm font-medium group-hover:text-lime transition-colors"
                        style={{ color: 'var(--text-primary)' }}>
                    {item.name}
                  </span>
                </GlassCard>
              </a>
            ))}
          </div>
        </div>

        {/* Location */}
        <div className="text-center">
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
            📍 {t('location')}
          </p>
        </div>
      </motion.div>
    </div>
  );
}
