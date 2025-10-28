import i18next from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';
import Backend from 'i18next-http-backend';

i18next
  .use(Backend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    debug: true,
    fallbackLng: 'ar',
    returnObjects: true,
    lng: localStorage.getItem('i18nextLng') || 'en',
    detection: {
      order: ['localStorage'],
      caches: ['localStorage'],
    },
  });
