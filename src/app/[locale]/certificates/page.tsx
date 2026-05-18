import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import CertificatesClient from './CertificatesClient';

interface Props { params: { locale: string } }

export async function generateMetadata({ params: { locale } }: Props) {
  const t = await getTranslations({ locale, namespace: 'certificates' });
  return { title: t('title') };
}

export default async function CertificatesPage({ params: { locale } }: Props) {
  unstable_setRequestLocale(locale);
  let certificates: any[] = [];
  try {
    const { getAllCertificates } = await import('@/lib/queries/certificates');
    certificates = await getAllCertificates(locale);
  } catch {}
  return <CertificatesClient locale={locale} certificates={certificates} />;
}
