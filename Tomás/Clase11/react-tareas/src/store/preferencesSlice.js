import { createSlice } from "@reduxjs/toolkit";

const preferencesSlice = createSlice({
  name: "preferences",
  initialState: {
    theme: "light",
    compact: false,
  },
  reducers: {
    toggleTheme(state) {
      state.theme = state.theme === "light" ? "dark" : "light";
    },
    toggleCompact(state) {
      state.compact = !state.compact;
    },
  },
});

export const { toggleTheme, toggleCompact } = preferencesSlice.actions;
export default preferencesSlice.reducer;