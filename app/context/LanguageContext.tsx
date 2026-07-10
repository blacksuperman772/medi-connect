"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { LANGUAGES, DEFAULT_LANGUAGE, LanguageCode } from "@/lib/config/languages";

interface LanguageContextValue {
  lang: LanguageCode;
  setLang: (lang: LanguageCode) => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: DEFAULT_LANGUAGE,
  setLang: () => {},
});

export function useGlobalLanguage() {
  return useContext(LanguageContext);
}

export default function LanguageProvider({
  children,
  initial,
}: {
  children: React.ReactNode;
  initial?: LanguageCode;
}) {
  const [lang, setLang] = useState<LanguageCode>(initial ?? DEFAULT_LANGUAGE);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("mc-lang");
      if (saved && LANGUAGES.find((l) => l.code === saved)) {
        setLang(saved as LanguageCode);
      }
    } catch {}
  }, []);

  const change = (code: LanguageCode) => {
    setLang(code);
    try {
      localStorage.setItem("mc-lang", code);
    } catch {}
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang: change }}>
      {children}
    </LanguageContext.Provider>
  );
}
