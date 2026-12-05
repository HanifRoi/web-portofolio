import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { englishCopy } from "../data/translations";

const LanguageContext = createContext(null);

function getInitialLanguage() {
  try {
    return localStorage.getItem("portfolio-language") === "en" ? "en" : "id";
  } catch {
    return "id";
  }
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(getInitialLanguage);
  const value = useMemo(
    () => ({ language, setLanguage, copy: language === "en" ? englishCopy : null }),
    [language],
  );

  useEffect(() => {
    document.documentElement.lang = language;
    document.title =
      language === "en" ? "Hanif Roihan | Portfolio" : "Hanif Roihan | Portofolio";
    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.content =
        language === "en"
          ? "Hanif Roihan's portfolio, a Computer Science graduate."
          : "Portofolio Hanif Roihan, lulusan baru Ilmu Komputer.";
    }
    try {
      localStorage.setItem("portfolio-language", language);
    } catch {
      // The language toggle still works if browser storage is unavailable.
    }
  }, [language]);

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
