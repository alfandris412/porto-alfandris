import type { Locale } from '@/lib/types/app.types';

/**
 * Pick the correct bilingual field based on locale
 */
export function localeField<T>(
  locale: Locale | string,
  idValue: T,
  enValue: T
): T {
  return locale === 'id' ? idValue : enValue;
}

/**
 * Map a bilingual object (e.g. { id: "...", en: "..." }) to the correct locale
 */
export function localeBio(
  locale: Locale | string,
  bio: { id: string; en: string } | null
): string {
  if (!bio) return '';
  return locale === 'id' ? bio.id : bio.en;
}
