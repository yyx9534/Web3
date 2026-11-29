import React, { createContext, useContext, useEffect, useState } from "react";

export type SiteLanguage = "en" | "nl" | "zh";

interface LanguageContextValue {
  lang: SiteLanguage;
  setLang: (next: SiteLanguage) => void;
  toggleLang: () => void;
  t: (en: string, zh: string, nl?: string) => string;
}

const STORAGE_KEY = "yeah_agency_site_lang";

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  setLang: () => {},
  toggleLang: () => {},
  t: (en) => en,
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [lang, setLangState] = useState<SiteLanguage>(() => {
    if (typeof window === "undefined") return "en";
    try {
      const urlLang = new URLSearchParams(window.location.search).get("lang");
      if (urlLang === "zh" || urlLang === "nl" || urlLang === "en") return urlLang;
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "zh" || saved === "nl" || saved === "en") return saved;
    } catch {
      // Ignore storage access errors
    }
    return "en";
  });

  const setLang = (next: SiteLanguage) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage access errors
    }
  };

  const toggleLang = () => {
    setLang(lang === "en" ? "nl" : lang === "nl" ? "zh" : "en");
  };

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang =
        lang === "zh" ? "zh-CN" : lang === "nl" ? "nl" : "en";
    }
  }, [lang]);

  const t = (en: string, zh: string, nl?: string) => {
    if (lang === "zh") return zh;
    if (lang === "nl") return nl ?? en;
    return en;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
