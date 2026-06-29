import { createSlice } from "@reduxjs/toolkit";

const stored = localStorage.getItem("darkMode");

const initialState = {
  dark: stored === "true",
};

const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    toggleDark(state) {
      state.dark = !state.dark;
      localStorage.setItem("darkMode", state.dark);
      if (state.dark) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    },
  },
});

export const { toggleDark } = themeSlice.actions;
export default themeSlice.reducer;
