'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import GlassCard from '@/components/ui/GlassCard';
import type { CertificateLocale } from '@/lib/types/app.types';

interface Props { locale: string; certificates: CertificateLocale[] }

export default function CertificatesClient({ locale, certificates }: Props) {
  const t = useTranslations('certificates');

  const copyId = (id: string) => {
    navigator.clipboard.writeText(id);
  };

  return (
    <div className="section-container py-16">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <h1 className="heading-section mb-4">{t('title')}</h1>
        <p className="subtitle-section mb-12">{t('subtitle')}</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certificates.map((cert, i) => (
            <motion.div key={cert.id}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.5 }}>
              <GlassCard padding="lg" className="h-full">
                <div className="flex items-start justify-between mb-4">
                  <span className="tag">{cert.category}</span>
                  {cert.date_issued && (
                    <span className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
                      {cert.date_issued}
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-bold mb-2" style={{ color: 'var(--text-primary)' }}>{cert.name}</h3>
                <p className="text-sm font-medium mb-4" style={{ color: cert.issuer_color }}>{cert.issuer}</p>

                {cert.description && (
                  <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text-muted)' }}>
                    {cert.description}
                  </p>
                )}

                {cert.skills_covered.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {cert.skills_covered.map((skill) => (
                      <span key={skill} className="tag text-[10px]">{skill}</span>
                    ))}
                  </div>
                )}

                <div className="flex gap-2 mt-auto pt-4" style={{ borderTop: '1px solid var(--surface-border)' }}>
                  {cert.verify_url ? (
                    <a href={cert.verify_url} target="_blank" rel="noopener noreferrer"
                       className="btn-ghost text-xs py-2 px-4">{t('verify')}</a>
                  ) : cert.credential_id ? (
                    <button onClick={() => copyId(cert.credential_id!)}
                            className="btn-ghost text-xs py-2 px-4">{t('copy_id')}</button>
                  ) : null}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {certificates.length === 0 && (
          <div className="text-center py-20" style={{ color: 'var(--text-muted)' }}>
            {locale === 'id' ? 'Belum ada sertifikat.' : 'No certificates yet.'}
          </div>
        )}
      </motion.div>
    </div>
  );
}
