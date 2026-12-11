import { createContext, useContext, useEffect, useState } from "react";

export const PreferencesContext = createContext(null);

export function PreferencesProvider({ children }) {
  const [theme, setTheme] = useState("light");
  const [compact, setCompact] = useState(false);

  const toggleTheme = () => setTheme((t) => (t === "light" ? "dark" : "light"));
  const toggleCompact = () => setCompact((c) => !c);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const value = { theme, compact, toggleTheme, toggleCompact };
  return <PreferencesContext value={value}>{children}</PreferencesContext>;
}

export function usePreferences() {
  const ctx = useContext(PreferencesContext);
  if (!ctx) throw new Error("usePreferences va dentro de <PreferencesProvider>");
  return ctx;
}