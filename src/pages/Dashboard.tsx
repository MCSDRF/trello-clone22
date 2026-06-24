import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addBoard, deleteBoard } from '../store/boardSlice';
import { useNavigate } from 'react-router-dom';
import { Button, Input, Modal } from '../components/common';

export function Dashboard() {
  const boards = useSelector((state: any) => state.boards.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');

  const handleAddBoard = () => {
    if (newTitle.trim()) {
      dispatch(addBoard({ title: newTitle.trim(), columns: [] }));
      setNewTitle('');
      setIsModalOpen(false);
    }
  };

  return (
    <div style={{ padding: '16px' }}>
      <h1 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '16px' }}>Мои доски</h1>
      <Button onClick={() => setIsModalOpen(true)}>Создать доску</Button>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px', marginTop: '20px' }}>
        {boards.map((board: any) => (
          <div
            key={board.id}
            style={{ background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', cursor: 'pointer' }}
            onClick={() => navigate(`/board/${board.id}`)}
          >
            <h2 style={{ fontSize: '20px', fontWeight: '600', margin: '0 0 8px 0' }}>{board.title}</h2>
            <p style={{ margin: 0, color: '#666', fontSize: '14px' }}>Колонок: {board.columns.length}</p>
            <Button
              variant="danger"
              onClick={(e: any) => { e.stopPropagation(); dispatch(deleteBoard(board.id)); }}
              style={{ marginTop: '8px' }}
            >
              Удалить
            </Button>
          </div>
        ))}
      </div>
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '16px' }}>Новая доска</h2>
        <Input
          placeholder="Название доски"
          value={newTitle}
          onChange={(e: any) => setNewTitle(e.target.value)}
        />
        <Button onClick={handleAddBoard} style={{ marginTop: '12px' }}>Создать</Button>
      </Modal>
    </div>
  );
}