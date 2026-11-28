import { configureStore, createListenerMiddleware, isAnyOf } from '@reduxjs/toolkit';
import authReducer, { loginCredentialsThunk, loginDemoThunk, logout, signupUserThunk, switchActiveRole } from '@/store/slices/authSlice';
import themeReducer, { setThemeMode, toggleCursorRipple } from '@/store/slices/themeSlice';
import financeReducer, {
  allocateClientCapital,
  executeQuickTransferThunk,
  recordAuditAction,
  topUpSavingsPot,
  updateBudgetLimit,
} from '@/store/slices/financeSlice';
import cardsReducer, { addLinkedCard, toggleFreezeCard } from '@/store/slices/cardsSlice';
import uiReducer from '@/store/slices/uiSlice';
import { financeApi } from '@/store/api/financeApi';

const persistenceMiddleware = createListenerMiddleware();

persistenceMiddleware.startListening({
  matcher: isAnyOf(
    loginCredentialsThunk.fulfilled,
    loginDemoThunk.fulfilled,
    signupUserThunk.fulfilled,
    switchActiveRole,
    logout,
    setThemeMode,
    toggleCursorRipple,
    addLinkedCard,
    toggleFreezeCard,
    updateBudgetLimit,
    topUpSavingsPot,
    allocateClientCapital,
    executeQuickTransferThunk.fulfilled
  ),
  effect: (action, listenerApi) => {
    const state = listenerApi.getState() as RootState;
    try {
      localStorage.setItem('finpulse_uk_theme', JSON.stringify(state.theme));
      if (state.auth.user) {
        localStorage.setItem('finpulse_uk_auth', JSON.stringify({ user: state.auth.user, token: state.auth.token }));
      } else {
        localStorage.removeItem('finpulse_uk_auth');
      }
    } catch {
      // Ignore storage quota errors
    }

    listenerApi.dispatch(
      recordAuditAction({
        id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        type: action.type,
        timestamp: new Date().toLocaleTimeString('en-GB'),
        payloadPreview: JSON.stringify(action.payload ?? {}).slice(0, 120),
      })
    );
  },
});

export const store = configureStore({
  reducer: {
    auth: authReducer,
    theme: themeReducer,
    finance: financeReducer,
    cards: cardsReducer,
    ui: uiReducer,
    [financeApi.reducerPath]: financeApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .prepend(persistenceMiddleware.middleware)
      .concat(financeApi.middleware),
  devTools: import.meta.env.DEV,
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
