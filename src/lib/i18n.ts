import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import translationEN from '../locales/en/translation.json';
import translationHI from '../locales/hi/translation.json';
import translationBN from '../locales/bn/translation.json';
import translationMR from '../locales/mr/translation.json';
import translationTE from '../locales/te/translation.json';
import translationTA from '../locales/ta/translation.json';
import translationGU from '../locales/gu/translation.json';

const resources = {
  en: { translation: translationEN },
  hi: { translation: translationHI },
  bn: { translation: translationBN },
  mr: { translation: translationMR },
  te: { translation: translationTE },
  ta: { translation: translationTA },
  gu: { translation: translationGU }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false, // not needed for react as it escapes by default
    }
  });

export default i18n;
