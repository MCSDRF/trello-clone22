import { createSlice } from '@reduxjs/toolkit';
import { loadCards, saveCards } from '../services/api';

const initialState = {
  items: loadCards(),
};

const cardSlice = createSlice({
  name: 'cards',
  initialState,
  reducers: {
    addCard: (state, action) => {
      const newCard = {
        ...action.payload,
        id: Date.now().toString(),
      };
      state.items.push(newCard);
      saveCards(state.items);
    },
    updateCard: (state, action) => {
      const index = state.items.findIndex((c) => c.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = action.payload;
        saveCards(state.items);
      }
    },
    deleteCard: (state, action) => {
      state.items = state.items.filter((c) => c.id !== action.payload);
      saveCards(state.items);
    },
    moveCard: (state, action) => {
      const { cardId, newStatus } = action.payload;
      const card = state.items.find((c) => c.id === cardId);
      if (card) {
        card.status = newStatus;
        saveCards(state.items);
      }
    },
  },
});

export const { addCard, updateCard, deleteCard, moveCard } = cardSlice.actions;
export default cardSlice.reducer;