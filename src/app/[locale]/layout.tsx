import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, unstable_setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { locales } from '@/i18n';
import ThemeProvider from '@/providers/ThemeProvider';
import LenisProvider from '@/providers/LenisProvider';
import TransitionProvider from '@/providers/TransitionProvider';
import CustomCursor from '@/components/ui/CustomCursor';
import BackgroundOrbs from '@/components/ui/BackgroundOrbs';
import GrainOverlay from '@/components/ui/GrainOverlay';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import '@/app/globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Al Fandris — Junior Web Developer',
    template: '%s | Al Fandris',
  },
  description: 'Portfolio Al Fandris — Junior Web Developer dari Garut yang membangun pengalaman web fungsional dan bermakna.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  openGraph: {
    title: 'Al Fandris — Junior Web Developer',
    description: 'Portfolio Al Fandris — Junior Web Developer dari Garut yang membangun pengalaman web fungsional dan bermakna.',
    type: 'website',
  },
};

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: { locale: string };
}

export default async function LocaleLayout({ children, params: { locale } }: LocaleLayoutProps) {
  if (!locales.includes(locale as 'id' | 'en')) notFound();
  unstable_setRequestLocale(locale);

  const messages = await getMessages();

  return (
    <div className={`${inter.variable} ${jetbrains.variable} font-sans`}>
      <ThemeProvider>
        <NextIntlClientProvider messages={messages}>
          <LenisProvider>
            <TransitionProvider>
              <CustomCursor />
              <BackgroundOrbs />
              <GrainOverlay />
              <Navbar />
              <main className="relative z-10 min-h-screen pt-24">
                {children}
              </main>
              <Footer />
            </TransitionProvider>
          </LenisProvider>
        </NextIntlClientProvider>
      </ThemeProvider>
    </div>
  );
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}
