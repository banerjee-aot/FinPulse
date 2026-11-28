import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { AppNotification } from '@/types/finance';

export type LegalTab = 'privacy' | 'terms' | 'fscs' | 'cookies';

interface ToastItem {
  id: string;
  message: string;
}

interface UiState {
  privacyHidden: boolean;
  reloading: boolean;
  reloadLabel: string;
  legalModalOpen: boolean;
  legalTab: LegalTab;
  addCardModalOpen: boolean;
  notifications: AppNotification[];
  toasts: ToastItem[];
}

const initialState: UiState = {
  privacyHidden: false,
  reloading: false,
  reloadLabel: 'Securing FinPulse UK Session',
  legalModalOpen: false,
  legalTab: 'privacy',
  addCardModalOpen: false,
  notifications: [
    { id: 'n1', title: 'Faster Payment Received', detail: '+£8,950.00 from Canary Wharf Retainer', time: '2h ago', unread: true },
    { id: 'n2', title: 'Upcoming Direct Debit', detail: 'HMRC VAT Quarterly (£3,480.00) on 28 Nov', time: '5h ago', unread: true },
    { id: 'n3', title: 'UK ISA Allowance', detail: '£5,800 remaining for 2026/27 tax year', time: 'Yesterday', unread: false },
  ],
  toasts: [],
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    togglePrivacy(state) {
      state.privacyHidden = !state.privacyHidden;
    },
    startReload(state, action: PayloadAction<string | undefined>) {
      state.reloading = true;
      state.reloadLabel = action.payload || 'Syncing FinPulse UK';
    },
    stopReload(state) {
      state.reloading = false;
    },
    openLegalModal(state, action: PayloadAction<LegalTab | undefined>) {
      state.legalModalOpen = true;
      state.legalTab = action.payload || 'privacy';
    },
    closeLegalModal(state) {
      state.legalModalOpen = false;
    },
    setAddCardModalOpen(state, action: PayloadAction<boolean>) {
      state.addCardModalOpen = action.payload;
    },
    markAllNotificationsRead(state) {
      state.notifications.forEach((n) => {
        n.unread = false;
      });
    },
    pushToast(state, action: PayloadAction<string>) {
      state.toasts.push({ id: `t-${Date.now()}-${Math.random()}`, message: action.payload });
      if (state.toasts.length > 4) state.toasts.shift();
    },
    dismissToast(state, action: PayloadAction<string>) {
      state.toasts = state.toasts.filter((t) => t.id !== action.payload);
    },
  },
});

export const {
  togglePrivacy,
  startReload,
  stopReload,
  openLegalModal,
  closeLegalModal,
  setAddCardModalOpen,
  markAllNotificationsRead,
  pushToast,
  dismissToast,
} = uiSlice.actions;

export default uiSlice.reducer;
