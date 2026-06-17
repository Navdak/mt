import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

/** 19+ supported locales. Bundle real namespaces per language in production;
 *  lazy-load via i18next-http-backend so initial JS stays small. */
export const LOCALES = [
  { code: "en", label: "English" },   { code: "es", label: "Espa\u00f1ol" },
  { code: "fr", label: "Fran\u00e7ais" }, { code: "de", label: "Deutsch" },
  { code: "pt", label: "Portugu\u00eas" }, { code: "it", label: "Italiano" },
  { code: "ru", label: "\u0420\u0443\u0441\u0441\u043a\u0438\u0439" }, { code: "zh", label: "\u4e2d\u6587" },
  { code: "ja", label: "\u65e5\u672c\u8a9e" }, { code: "ko", label: "\ud55c\uad6d\uc5b4" },
  { code: "ar", label: "\u0627\u0644\u0639\u0631\u0628\u064a\u0629" }, { code: "hi", label: "\u0939\u093f\u0928\u094d\u0926\u0940" },
  { code: "tr", label: "T\u00fcrk\u00e7e" }, { code: "id", label: "Indonesia" },
  { code: "nl", label: "Nederlands" }, { code: "pl", label: "Polski" },
  { code: "sw", label: "Kiswahili" }, { code: "yo", label: "Yor\u00f9b\u00e1" },
  { code: "vi", label: "Ti\u1ebfng Vi\u1ec7t" }, { code: "th", label: "\u0e44\u0e17\u0e22" },
] as const;

export const RTL = new Set(["ar", "he", "fa", "ur"]);

const en = {
  translation: {
    play: "Play", dashboard: "Dashboard", profile: "Profile",
    leaderboards: "Leaderboards", daily: "Daily Challenge", journey: "Journey",
    lockIn: "Lock it in", walkAway: "Walk away", correct: "Correct!", wrong: "Not quite",
  },
};

i18n.use(LanguageDetector).use(initReactI18next).init({
  resources: { en },
  fallbackLng: "en",
  supportedLngs: LOCALES.map((l) => l.code),
  interpolation: { escapeValue: false },
});

export default i18n;
