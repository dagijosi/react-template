import i18n from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";

export const SUPPORTED_LNGS = ["en"] as const;

if (!i18n.isInitialized) {
  i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
      fallbackLng: "en",
      supportedLngs: [...SUPPORTED_LNGS],
      interpolation: { escapeValue: false },
      detection: {
        order: ["localStorage", "navigator", "htmlTag"],
        caches: ["localStorage"],
      },
      resources: {
        en: {
          translation: {
            common: {
              loading: "Loading...",
              reload: "Reload",
              goBack: "Go Back",
              retry: "Retry",
            },
            auth: {
              signIn: "Sign in",
              signOut: "Sign out",
              email: "Email",
              password: "Password",
            },
          },
        },
      },
    });
}

export default i18n;
