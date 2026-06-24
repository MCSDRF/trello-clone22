import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { CardItem } from '../Card/CardItem';

export function Column({ column, cards }) {
  return (
    <div style={{ background: '#f8f9fa', padding: '16px', borderRadius: '12px', minWidth: '280px', minHeight: '300px' }}>
      <h3 style={{ margin: '0 0 16px 0', fontSize: '18px', fontWeight: 600 }}>{column.title}</h3>
      <SortableContext items={column.cardIds} strategy={verticalListSortingStrategy}>
        {cards.map((card) => (
          <CardItem key={card.id} card={card} />
        ))}
      </SortableContext>
    </div>
  );
}