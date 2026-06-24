import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

export function CardItem({ card }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: card.id });
  const style = { transform: CSS.Transform.toString(transform), transition };

  const priorityColor = {
    low: { background: '#d4edda', color: '#155724' },
    medium: { background: '#fff3cd', color: '#856404' },
    high: { background: '#f8d7da', color: '#721c24' },
  };

  return (
    <div
      ref={setNodeRef}
      style={{ ...style, background: 'white', padding: '12px 16px', borderRadius: '8px', boxShadow: '0 1px 4px rgba(0,0,0,0.1)', marginBottom: '10px', cursor: 'grab' }}
      {...attributes}
      {...listeners}
    >
      <div style={{ fontWeight: 600, fontSize: '15px' }}>{card.title}</div>
      <div style={{ color: '#666', fontSize: '13px', marginTop: '4px' }}>{card.description}</div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px', fontSize: '12px' }}>
        <span style={{ padding: '2px 10px', borderRadius: '12px', ...priorityColor[card.priority] }}>
          {card.priority}
        </span>
        <span>{card.dueDate}</span>
      </div>
    </div>
  );
}