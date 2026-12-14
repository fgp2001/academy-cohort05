import { create } from "zustand";
import { persist } from "zustand/middleware";

export const usePreferences = create(
  persist(
    (set) => ({
      theme: "light",
      compact: false,
      toggleTheme: () =>
        set((s) => ({ theme: s.theme === "light" ? "dark" : "light" })),
      toggleCompact: () => set((s) => ({ compact: !s.compact })),
      resetPreferences: () => set({ theme: "light", compact: false }),
    }),
    { name: "kopius-preferences" }
  )
);