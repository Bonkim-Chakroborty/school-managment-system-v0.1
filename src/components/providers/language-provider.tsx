"use client";

import * as React from "react";
import {
  dictionaries,
  type Dictionary,
  type Language,
} from "@/lib/i18n/dictionaries";

const STORAGE_KEY = "sms_language";

interface LanguageContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
  t: Dictionary;
}

const LanguageContext = React.createContext<LanguageContextValue | undefined>(
  undefined
);

function applyDocumentLanguage(language: Language): void {
  if (typeof document === "undefined") {
    return;
  }
  document.documentElement.lang = language;
  if (language === "bn") {
    document.body.classList.remove("font-sans");
    document.body.classList.add("font-bangla");
  } else {
    document.body.classList.remove("font-bangla");
    document.body.classList.add("font-sans");
  }
}

export function LanguageProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [language, setLanguageState] = React.useState<Language>("en");

  React.useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored === "en" || stored === "bn") {
        setLanguageState(stored);
        applyDocumentLanguage(stored);
        return;
      }
    } catch {
      // Ignore storage errors in restricted environments
    }
    applyDocumentLanguage("en");
  }, []);

  const setLanguage = React.useCallback((nextLanguage: Language) => {
    setLanguageState(nextLanguage);
    applyDocumentLanguage(nextLanguage);
    try {
      window.localStorage.setItem(STORAGE_KEY, nextLanguage);
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, []);

  const value = React.useMemo<LanguageContextValue>(
    () => ({
      language,
      setLanguage,
      t: dictionaries[language],
    }),
    [language, setLanguage]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const context = React.useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
