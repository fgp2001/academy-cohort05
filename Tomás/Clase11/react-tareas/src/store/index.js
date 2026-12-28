import { configureStore } from "@reduxjs/toolkit";
import preferencesReducer from "./preferencesSlice.js";

const storageKey = "react-tareas-redux-preferences";

function loadPreferences() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));

    if (
      (saved?.theme === "light" || saved?.theme === "dark") &&
      typeof saved.compact === "boolean"
    ) {
      return { theme: saved.theme, compact: saved.compact };
    }
  } catch {
    // Si el almacenamiento falla, el slice usa sus valores iniciales.
  }

  return undefined;
}

const savedPreferences = loadPreferences();

export const store = configureStore({
  reducer: {
    preferences: preferencesReducer,
  },
  preloadedState: savedPreferences
    ? { preferences: savedPreferences }
    : undefined,
});

store.subscribe(() => {
  try {
    localStorage.setItem(
      storageKey,
      JSON.stringify(store.getState().preferences)
    );
  } catch {
    // La app puede seguir funcionando si el navegador bloquea el guardado.
  }
});