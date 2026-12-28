import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    theme: "light",
    compact: false
};

export const preferencesSlice = createSlice({
    name: "preferences",
    initialState,
    reducers: {
        toggleTheme: (state) => {
            state.theme = state.theme === "light" ? "dark" : "light";
        },
        toggleCompact: (state) => {
            state.compact = !state.compact;
        }
    }
});

export const { toggleTheme, toggleCompact } = preferencesSlice.actions;

export default preferencesSlice.reducer;
