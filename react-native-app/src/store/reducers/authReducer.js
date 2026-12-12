import { createSlice } from "@reduxjs/toolkit";
import authState from "../states/authState";

const authSlice = createSlice({
  name: "auth",
  initialState: authState,
  reducers: {
    // Set the merged user object (auth + app data)
    setUser: (state, action) => {
      state.user = action.payload;
      state.error = null;
    },
    
    // Loading state
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    
    // Set error
    setError: (state, action) => {
      state.error = action.payload;
    },
    
    // Clear error
    clearError: (state) => {
      state.error = null;
    },
    
    // Logout: clear user and error
    logout: (state) => {
      state.user = null;
      state.error = null;
    },
  },
});

export const { setUser, setLoading, setError, clearError, logout } = authSlice.actions;
export default authSlice.reducer;
