export type Priority = 'low' | 'medium' | 'high';
export type Status = 'todo' | 'inProgress' | 'done';

export interface Card {
  id: string;
  title: string;
  description?: string;
  status: Status;
  priority: Priority;
  dueDate: string;
  assignee?: string;
}

export interface Column {
  id: string;
  title: string;
  cardIds: string[];
}

export interface Board {
  id: string;
  title: string;
  columns: Column[];
}