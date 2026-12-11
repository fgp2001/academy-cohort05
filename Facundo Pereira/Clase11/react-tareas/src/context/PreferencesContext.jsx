import { createContext, useContext, useState } from "react";

const PreferencesContext = createContext(null);

export function PreferencesProvider({ children }) {
    const [theme, setTheme] = useState("light");
    const [compact, setCompact] = useState(false);

    function toggleTheme() { setTheme((current) => current === "light" ? "dark" : "light"); }
    function toggleCompact() { setCompact((current) => !current); }

    const value = { theme, compact, toggleTheme, toggleCompact };

    return (
        <PreferencesContext.Provider value={value}>
            <div data-theme={theme}>
                {children}
            </div>
        </PreferencesContext.Provider>
    );
}

export function usePreferences() {
    const context = useContext(PreferencesContext);

    if (!context) {
        throw new Error("usePreferences debe utilizarse dentro de PreferencesProvider");
    }

    return context;
}