import { createSlice } from "@reduxjs/toolkit";

const stored = localStorage.getItem("authUser");

const initialState = {
  user: stored ? JSON.parse(stored) : null,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginSuccess(state, action) {
      state.user = action.payload;
      state.error = null;
      localStorage.setItem("authUser", JSON.stringify(action.payload));
    },
    loginFailed(state, action) {
      state.error = action.payload;
    },
    logout(state) {
      state.user = null;
      state.error = null;
      localStorage.removeItem("authUser");
    },
    clearError(state) {
      state.error = null;
    },
  },
});

export const { loginSuccess, loginFailed, logout, clearError } = authSlice.actions;
export default authSlice.reducer;
