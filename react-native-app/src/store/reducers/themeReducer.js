import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import AsyncStorage from "@react-native-async-storage/async-storage";
import themeState from "../states/themeState";

export const loadTheme = createAsyncThunk("theme/load", async () => {
  const storedTheme = await AsyncStorage.getItem("themeMode");
  return storedTheme || "light";
});

const themeSlice = createSlice({
  name: "theme",
  initialState: themeState,
  reducers: {
    setTheme: (state, action) => {
      state.mode =action.payload;
      AsyncStorage.setItem("themeMode", state.mode); // persist
    },
  },
  extraReducers: (builder) => {
    builder.addCase(loadTheme.fulfilled, (state, action) => {
      state.mode = action.payload;
    });
  },
});

export const { setTheme } = themeSlice.actions;
export default themeSlice.reducer;
