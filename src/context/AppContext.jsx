import { createContext, useContext, useState, useEffect } from "react";

const AppContext = createContext();

const SUPPORTED_LANGS = ["en", "es", "ca"];

export function AppProvider({ children }) {
  // Language: 'en' (English, default), 'es' (Español), or 'ca' (Català)
  const [lang, setLangState] = useState(() => {
    const saved = localStorage.getItem("killiantr_lang_v2");
    if (saved && SUPPORTED_LANGS.includes(saved)) {
      return saved;
    }
    return "en";
  });

  // Theme: 'dark' or 'light'
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("killiantr_theme") || "dark";
  });

  const setLang = (nextLang) => {
    if (SUPPORTED_LANGS.includes(nextLang)) {
      setLangState(nextLang);
    }
  };

  useEffect(() => {
    localStorage.setItem("killiantr_lang_v2", lang);
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    localStorage.setItem("killiantr_theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
    if (theme === "light") {
      document.body.classList.add("light-mode");
      document.body.classList.remove("dark-mode");
    } else {
      document.body.classList.add("dark-mode");
      document.body.classList.remove("light-mode");
    }
  }, [theme]);

  const toggleLang = () => {
    setLangState((prev) => {
      const idx = SUPPORTED_LANGS.indexOf(prev);
      return SUPPORTED_LANGS[(idx + 1) % SUPPORTED_LANGS.length];
    });
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        theme,
        setTheme,
        toggleTheme,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
