import { configureStore } from "@reduxjs/toolkit";
import preferencesReducer from "./preferencesSlice";

const savedPreferences = localStorage.getItem("preferences");

const preloadedState = savedPreferences
    ? { preferences: JSON.parse(savedPreferences) }
    : undefined;

export const store = configureStore({
    reducer: {
        preferences: preferencesReducer
    },
    preloadedState
});

store.subscribe(() => {
    const preferences = store.getState().preferences;

    localStorage.setItem("preferences", JSON.stringify(preferences));
});