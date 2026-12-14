import type { Locale } from '../types/domain';
import { ES, type PreviewDictionary } from '../i18n/es';
import { EN } from '../i18n/en';
import { DE } from '../i18n/de';

const DICTS: Record<Locale, PreviewDictionary> = { es: ES, en: EN, de: DE };
const KEY = 'hv_preview_2026_locale';

export function getSavedLocale(): Locale {
  try {
    const v = sessionStorage.getItem(KEY);
    if (v === 'es' || v === 'en' || v === 'de') return v;
  } catch {
    // Fallback
  }
  return 'es';
}

export function saveLocale(l: Locale): void {
  try {
    sessionStorage.setItem(KEY, l);
  } catch {
    // No-op
  }
}

export function getDict(l: Locale): PreviewDictionary {
  return DICTS[l] ?? ES;
}
