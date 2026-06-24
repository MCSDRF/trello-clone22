import { createSlice } from '@reduxjs/toolkit';
import { loadBoards, saveBoards } from '../services/api';

const initialState = {
  items: loadBoards(),
};

const boardSlice = createSlice({
  name: 'boards',
  initialState,
  reducers: {
    addBoard: (state, action) => {
      const newBoard = {
        ...action.payload,
        id: Date.now().toString(),
        columns: action.payload.columns || [
          { id: 'col1', title: 'To Do', cardIds: [] },
          { id: 'col2', title: 'In Progress', cardIds: [] },
          { id: 'col3', title: 'Done', cardIds: [] },
        ],
      };
      state.items.push(newBoard);
      saveBoards(state.items);
    },
    deleteBoard: (state, action) => {
      state.items = state.items.filter((b) => b.id !== action.payload);
      saveBoards(state.items);
    },
    updateBoard: (state, action) => {
      const index = state.items.findIndex((b) => b.id === action.payload.id);
      if (index !== -1) state.items[index] = action.payload;
      saveBoards(state.items);
    },
  },
});

export const { addBoard, deleteBoard, updateBoard } = boardSlice.actions;
export default boardSlice.reducer;