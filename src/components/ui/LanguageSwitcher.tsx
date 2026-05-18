'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useLocale } from 'next-intl';
import { motion } from 'framer-motion';

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const toggleLocale = () => {
    const newLocale = locale === 'id' ? 'en' : 'id';
    // Replace the locale segment in the pathname
    const segments = pathname.split('/');
    if (segments[1] === 'id' || segments[1] === 'en') {
      segments[1] = newLocale;
    } else {
      segments.splice(1, 0, newLocale);
    }
    router.push(segments.join('/'));
  };

  return (
    <button
      onClick={toggleLocale}
      className="relative flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium 
                 border transition-all duration-300 hover:border-lime"
      style={{ borderColor: 'var(--surface-border)', color: 'var(--text-secondary)' }}
      aria-label={`Switch to ${locale === 'id' ? 'English' : 'Indonesian'}`}
    >
      <motion.span
        key={locale}
        initial={{ y: -8, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 8, opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="uppercase tracking-wider"
      >
        {locale === 'id' ? '🇮🇩 ID' : '🇬🇧 EN'}
      </motion.span>
    </button>
  );
}
