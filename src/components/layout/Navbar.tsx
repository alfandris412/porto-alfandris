'use client';

import { useState, useEffect } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from 'next-themes';
import TransitionLink from '@/components/ui/TransitionLink';
import LanguageSwitcher from '@/components/ui/LanguageSwitcher';
import { cn } from '@/lib/utils/cn';

const navItems = [
  { key: 'home', href: '' },
  { key: 'about', href: '/about' },
  { key: 'skills', href: '/skills' },
  { key: 'projects', href: '/projects' },
  { key: 'certificates', href: '/certificates' },
  { key: 'education', href: '/education' },
  { key: 'contact', href: '/contact' },
] as const;

export default function Navbar() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (href: string) => {
    const fullPath = `/${locale}${href}`;
    if (href === '') return pathname === `/${locale}` || pathname === `/${locale}/`;
    return pathname.startsWith(fullPath);
  };

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          'fixed top-0 left-0 right-0 z-[100] transition-all duration-500',
          isScrolled ? 'py-3' : 'py-5'
        )}
      >
        <div className="section-container">
          <nav
            className={cn(
              'flex items-center justify-between px-6 py-3 rounded-2xl transition-all duration-500',
              isScrolled ? 'glass shadow-glass' : 'bg-transparent'
            )}
          >
            {/* Logo */}
            <TransitionLink href={`/${locale}`} className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm"
                   style={{ backgroundColor: 'var(--lime)', color: 'var(--lime-text)' }}>
                AF
              </div>
              <span className="font-semibold text-sm tracking-tight hidden sm:block"
                    style={{ color: 'var(--text-primary)' }}>
                Al Fandris
              </span>
            </TransitionLink>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <TransitionLink
                  key={item.key}
                  href={`/${locale}${item.href}`}
                  className={cn(
                    'px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-300',
                    isActive(item.href)
                      ? 'text-lime bg-lime/10'
                      : 'hover:text-lime'
                  )}
                  style={{ color: isActive(item.href) ? undefined : 'var(--text-secondary)' }}
                >
                  {t(item.key)}
                </TransitionLink>
              ))}
            </div>

            {/* Right side */}
            <div className="flex items-center gap-3">
              <LanguageSwitcher />
              
              {/* Theme toggle */}
              {mounted && (
                <button
                  onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                  className="w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300 
                             border hover:border-lime"
                  style={{ borderColor: 'var(--surface-border)', color: 'var(--text-secondary)' }}
                  aria-label="Toggle theme"
                >
                  {theme === 'dark' ? (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="5" />
                      <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
                    </svg>
                  ) : (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                    </svg>
                  )}
                </button>
              )}

              {/* Mobile menu button */}
              <button
                onClick={() => setIsMobileOpen(!isMobileOpen)}
                className="lg:hidden w-8 h-8 flex flex-col items-center justify-center gap-1.5"
                aria-label="Toggle menu"
              >
                <motion.span
                  animate={{ rotate: isMobileOpen ? 45 : 0, y: isMobileOpen ? 6 : 0 }}
                  className="w-5 h-0.5 block"
                  style={{ backgroundColor: 'var(--text-primary)' }}
                />
                <motion.span
                  animate={{ opacity: isMobileOpen ? 0 : 1 }}
                  className="w-5 h-0.5 block"
                  style={{ backgroundColor: 'var(--text-primary)' }}
                />
                <motion.span
                  animate={{ rotate: isMobileOpen ? -45 : 0, y: isMobileOpen ? -6 : 0 }}
                  className="w-5 h-0.5 block"
                  style={{ backgroundColor: 'var(--text-primary)' }}
                />
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[99] lg:hidden"
            style={{ backgroundColor: 'var(--background)' }}
          >
            <div className="flex flex-col items-center justify-center h-full gap-6">
              {navItems.map((item, i) => (
                <motion.div
                  key={item.key}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ delay: i * 0.05, duration: 0.3 }}
                >
                  <TransitionLink
                    href={`/${locale}${item.href}`}
                    onClick={() => setIsMobileOpen(false)}
                    className={cn(
                      'text-2xl font-semibold transition-colors duration-300',
                      isActive(item.href) ? 'text-lime' : ''
                    )}
                    style={{ color: isActive(item.href) ? undefined : 'var(--text-primary)' }}
                  >
                    {t(item.key)}
                  </TransitionLink>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
