import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { Column } from '../components/Column/Column';
import { CardForm } from '../components/Card/CardForm';
import { addCard, moveCard } from '../store/cardSlice';
import { updateBoard } from '../store/boardSlice';
import { useFilters } from '../hooks/useFilters';
import { DndContext, closestCorners } from '@dnd-kit/core';
import { arrayMove } from '@dnd-kit/sortable';
import { Modal, Button, Input } from '../components/common';

export function BoardPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const board = useSelector((state: any) =>
    state.boards.items.find((b: any) => b.id === id)
  );
  const allCards = useSelector((state: any) => state.cards.items);

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [sortBy, setSortBy] = useState('dueDate');
  const [isModalOpen, setIsModalOpen] = useState(false);

  if (!board) return <div>Доска не найдена</div>;

  const boardCardIds = board.columns?.flatMap((col: any) => col.cardIds) || [];
  const boardCards = allCards.filter((c: any) => boardCardIds.includes(c.id));
  const filteredCards = useFilters(boardCards, search, statusFilter, priorityFilter, sortBy);

  const getCardsForColumn = (col: any) =>
    filteredCards.filter((c: any) => col.cardIds.includes(c.id));

  const handleDragEnd = (event: any) => {
    const { active, over } = event;
    if (!over) return;

    const activeCardId = active.id;
    const overCardId = over.id;

    let sourceCol = board.columns.find((col: any) => col.cardIds.includes(activeCardId));
    if (!sourceCol) return;

    let targetCol = sourceCol;
    for (const col of board.columns) {
      if (col.cardIds.includes(overCardId) && col.id !== sourceCol.id) {
        targetCol = col;
        break;
      }
    }

    if (sourceCol.id === targetCol.id) {
      const oldIndex = sourceCol.cardIds.indexOf(activeCardId);
      const newIdx = targetCol.cardIds.indexOf(overCardId);
      const newCardIds = arrayMove(sourceCol.cardIds, oldIndex, newIdx);
      const updatedCol = { ...sourceCol, cardIds: newCardIds };
      const newColumns = board.columns.map((col: any) =>
        col.id === updatedCol.id ? updatedCol : col
      );
      dispatch(updateBoard({ ...board, columns: newColumns }));
    } else {
      const sourceIndex = sourceCol.cardIds.indexOf(activeCardId);
      const targetIndex = targetCol.cardIds.indexOf(overCardId);
      const newSourceCardIds = [...sourceCol.cardIds];
      newSourceCardIds.splice(sourceIndex, 1);
      const newTargetCardIds = [...targetCol.cardIds];
      newTargetCardIds.splice(targetIndex, 0, activeCardId);
      const newColumns = board.columns.map((col: any) => {
        if (col.id === sourceCol.id) return { ...col, cardIds: newSourceCardIds };
        if (col.id === targetCol.id) return { ...col, cardIds: newTargetCardIds };
        return col;
      });
      dispatch(updateBoard({ ...board, columns: newColumns }));
      const newStatus = targetCol.title.toLowerCase();
      dispatch(moveCard({ cardId: activeCardId, newStatus }));
    }
  };

  return (
    <div style={{ padding: '16px' }}>
      <h1 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '16px' }}>{board.title}</h1>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', marginBottom: '16px' }}>
        <Input
          placeholder="Поиск по карточкам"
          value={search}
          onChange={(e: any) => setSearch(e.target.value)}
          style={{ width: '256px' }}
        />
        <select
          value={statusFilter}
          onChange={(e: any) => setStatusFilter(e.target.value)}
          style={{ border: '1px solid #ddd', padding: '8px', borderRadius: '6px' }}
        >
          <option value="all">Все статусы</option>
          <option value="todo">To Do</option>
          <option value="inProgress">In Progress</option>
          <option value="done">Done</option>
        </select>
        <select
          value={priorityFilter}
          onChange={(e: any) => setPriorityFilter(e.target.value)}
          style={{ border: '1px solid #ddd', padding: '8px', borderRadius: '6px' }}
        >
          <option value="all">Все приоритеты</option>
          <option value="low">Низкий</option>
          <option value="medium">Средний</option>
          <option value="high">Высокий</option>
        </select>
        <select
          value={sortBy}
          onChange={(e: any) => setSortBy(e.target.value)}
          style={{ border: '1px solid #ddd', padding: '8px', borderRadius: '6px' }}
        >
          <option value="dueDate">По дате</option>
          <option value="priority">По приоритету</option>
          <option value="title">По названию</option>
        </select>
        <Button onClick={() => setIsModalOpen(true)}>+ Добавить карточку</Button>
      </div>

      <DndContext collisionDetection={closestCorners} onDragEnd={handleDragEnd}>
        <div style={{ display: 'flex', gap: '20px', overflowX: 'auto' }}>
          {board.columns.map((col: any) => (
            <Column key={col.id} column={col} cards={getCardsForColumn(col)} />
          ))}
        </div>
      </DndContext>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '16px' }}>Новая карточка</h2>
        <CardForm
          onSubmit={(data: any) => {
            const newCard = { 
              ...data, 
              status: 'todo',
              id: Date.now().toString()
            };
            
            console.log('📝 Создаём карточку:', newCard);
            dispatch(addCard(newCard));
            
            if (!board.columns || board.columns.length === 0) {
              console.error('❌ Нет колонок!');
              setIsModalOpen(false);
              return;
            }
            
            const firstCol = board.columns[0];
            const updatedCol = { 
              ...firstCol, 
              cardIds: [...firstCol.cardIds, newCard.id] 
            };
            const newColumns = board.columns.map((col: any) =>
              col.id === updatedCol.id ? updatedCol : col
            );
            dispatch(updateBoard({ ...board, columns: newColumns }));
            
            setIsModalOpen(false);
          }}
          defaultValues={{ priority: 'medium', dueDate: new Date().toISOString().slice(0, 10) }}
        />
      </Modal>
    </div>
  );
}
