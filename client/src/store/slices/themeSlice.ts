import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { ThemeMode } from '@/types/finance';

interface ThemeState {
  mode: ThemeMode;
  cursorRippleEnabled: boolean;
}

const initialState: ThemeState = {
  mode: 'system',
  cursorRippleEnabled: true,
};

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    setThemeMode(state, action: PayloadAction<ThemeMode>) {
      state.mode = action.payload;
    },
    toggleCursorRipple(state) {
      state.cursorRippleEnabled = !state.cursorRippleEnabled;
    },
  },
});

export const { setThemeMode, toggleCursorRipple } = themeSlice.actions;
export default themeSlice.reducer;
