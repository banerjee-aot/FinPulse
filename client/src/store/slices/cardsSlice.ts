import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { LinkedCard } from '@/types/finance';

interface CardsState {
  items: LinkedCard[];
  selectedCardId: string;
}

const initialState: CardsState = {
  selectedCardId: 'card-uk-1',
  items: [
    {
      id: 'card-uk-1',
      holderName: 'Oliver Kensington',
      bankName: 'Barclays UK Premier',
      network: 'Visa',
      pan: '4539 8821 4019 4821',
      last4: '4821',
      cvv: '842',
      expiry: '09/28',
      balance: 18420.5,
      limit: 25000,
      variant: 'obsidian',
      frozen: false,
    },
    {
      id: 'card-uk-2',
      holderName: 'Oliver Kensington',
      bankName: 'Monzo Flex UK',
      network: 'Mastercard',
      pan: '5355 2290 7741 9034',
      last4: '9034',
      cvv: '319',
      expiry: '11/27',
      balance: 6240.8,
      limit: 12000,
      variant: 'lime',
      frozen: false,
    },
    {
      id: 'card-uk-3',
      holderName: 'Thames Client Escrow',
      bankName: 'Starling Business UK',
      network: 'Mastercard',
      pan: '5299 6104 3382 7712',
      last4: '7712',
      cvv: '605',
      expiry: '04/29',
      balance: 42950.0,
      limit: 75000,
      variant: 'beige',
      frozen: false,
    },
  ],
};

const cardsSlice = createSlice({
  name: 'cards',
  initialState,
  reducers: {
    addLinkedCard(state, action: PayloadAction<Omit<LinkedCard, 'id' | 'frozen' | 'pan' | 'cvv'> & { pan?: string; cvv?: string }>) {
      const id = `card-uk-${Date.now()}`;
      const last4 = action.payload.last4.slice(-4).padStart(4, '0');
      state.items.unshift({
        ...action.payload,
        id,
        pan: action.payload.pan || `4539 7710 2841 ${last4}`,
        cvv: action.payload.cvv || String(Math.floor(100 + Math.random() * 899)),
        frozen: false,
      });
      state.selectedCardId = id;
    },
    toggleFreezeCard(state, action: PayloadAction<string>) {
      const target = state.items.find((c) => c.id === action.payload);
      if (target) target.frozen = !target.frozen;
    },
    selectCard(state, action: PayloadAction<string>) {
      state.selectedCardId = action.payload;
    },
  },
});

export const { addLinkedCard, toggleFreezeCard, selectCard } = cardsSlice.actions;
export default cardsSlice.reducer;
