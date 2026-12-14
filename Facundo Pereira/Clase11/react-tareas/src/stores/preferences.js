
import { create } from "zustand";
import { persist } from "zustand/middleware";

export const usePreferencesStore = create(
    persist(
        (set) => ({
            theme: "light",
            compact: false,

            toggleTheme: () =>
                set((state) => ({
                    theme: state.theme === "light" ? "dark" : "light"
                })),

            toggleCompact: () =>
                set((state) => ({
                    compact: !state.compact
                })),

            resetPreferences: () =>
                set({
                    theme: "light",
                    compact: false,
                })
        }),
        {
            name: "kopius-preferences"
        }
    )
);
