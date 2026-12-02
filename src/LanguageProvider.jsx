import { useCallback, useEffect, useMemo, useState } from "react";
import PropTypes from "prop-types";
import { LanguageContext } from "./LanguageContext";

const LANGUAGE_STORAGE_KEY = "aod-language";

function getInitialLanguage() {
  if (typeof window === "undefined") return "fr";

  try {
    return window.localStorage.getItem(LANGUAGE_STORAGE_KEY) === "en"
      ? "en"
      : "fr";
  } catch (error) {
    console.error("[language] Could not read saved language preference.", error);
    return "fr";
  }
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(getInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = language;

    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch (error) {
      console.error("[language] Could not save language preference.", error);
    }
  }, [language]);

  const toggleLanguage = useCallback(() => {
    setLanguage((currentLanguage) =>
      currentLanguage === "fr" ? "en" : "fr"
    );
  }, []);

  const t = useCallback(
    (frenchText, englishText) => {
      if (typeof frenchText !== "string" || typeof englishText !== "string") {
        throw new TypeError("Both French and English translations are required.");
      }

      return language === "en" ? englishText : frenchText;
    },
    [language]
  );

  const value = useMemo(
    () => ({ language, toggleLanguage, t }),
    [language, toggleLanguage, t]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

LanguageProvider.propTypes = {
  children: PropTypes.node.isRequired,
};
