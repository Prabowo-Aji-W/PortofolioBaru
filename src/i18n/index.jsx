import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import en from './locales/en';

/**
 * Minimal i18n layer.
 * - UI text lives in ./locales/<lang>.js and is read with t('section.key').
 * - Content in src/data can be a plain string or { en: '...', id: '...' };
 *   read it with l(value) to get the active language (falls back to English).
 *
 * To add Indonesian: create ./locales/id.js and add it to `locales` below.
 */
const locales = { en };
export const DEFAULT_LANG = 'en';
export const availableLanguages = Object.keys(locales);

const LanguageContext = createContext(null);

function lookup(obj, path) {
  return path.split('.').reduce((acc, key) => (acc == null ? acc : acc[key]), obj);
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(DEFAULT_LANG);

  const t = useCallback(
    (key) => lookup(locales[lang], key) ?? lookup(locales[DEFAULT_LANG], key) ?? key,
    [lang],
  );

  const l = useCallback(
    (value) => {
      if (value && typeof value === 'object' && !Array.isArray(value)) {
        return value[lang] ?? value[DEFAULT_LANG] ?? '';
      }
      return value;
    },
    [lang],
  );

  const ctx = useMemo(() => ({ lang, setLang, t, l }), [lang, t, l]);
  return <LanguageContext.Provider value={ctx}>{children}</LanguageContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useI18n must be used inside <LanguageProvider>');
  return ctx;
}
