import { Board, Card } from '../types';

const BOARDS_KEY = 'trello_boards';
const CARDS_KEY = 'trello_cards';

export const loadBoards = (): Board[] => {
  const data = localStorage.getItem(BOARDS_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveBoards = (boards: Board[]) => {
  localStorage.setItem(BOARDS_KEY, JSON.stringify(boards));
};

export const loadCards = (): Card[] => {
  const data = localStorage.getItem(CARDS_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveCards = (cards: Card[]) => {
  localStorage.setItem(CARDS_KEY, JSON.stringify(cards));
};

export const initData = () => {
  if (!localStorage.getItem(BOARDS_KEY)) {
    const initialBoard: Board = {
      id: 'board1',
      title: 'Моя доска',
      columns: [
        { id: 'col1', title: 'To Do', cardIds: [] },
        { id: 'col2', title: 'In Progress', cardIds: [] },
        { id: 'col3', title: 'Done', cardIds: [] },
      ],
    };
    saveBoards([initialBoard]);
    saveCards([]);
  }
};