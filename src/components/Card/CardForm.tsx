import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const cardSchema = z.object({
  title: z.string().min(3, 'Минимум 3 символа'),
  description: z.string().optional(),
  priority: z.enum(['low', 'medium', 'high']),
  dueDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Неверный формат (ГГГГ-ММ-ДД)'),
  assignee: z.string().optional(),
});

export function CardForm({ onSubmit, defaultValues }) {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(cardSchema),
    defaultValues: defaultValues || { priority: 'medium', dueDate: new Date().toISOString().slice(0,10) },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div style={{ marginBottom: '16px' }}>
        <label style={{ display: 'block', marginBottom: '4px', fontWeight: 500, fontSize: '14px' }}>Название *</label>
        <input {...register('title')} style={{ padding: '8px 12px', border: '1px solid #ddd', borderRadius: '6px', width: '100%' }} />
        {errors.title && <p style={{ color: '#e74c3c', fontSize: '13px', marginTop: '4px' }}>{String(errors.title.message)}</p>}
      </div>
      <div style={{ marginBottom: '16px' }}>
        <label style={{ display: 'block', marginBottom: '4px', fontWeight: 500, fontSize: '14px' }}>Описание</label>
        <input {...register('description')} style={{ padding: '8px 12px', border: '1px solid #ddd', borderRadius: '6px', width: '100%' }} />
      </div>
      <div style={{ marginBottom: '16px' }}>
        <label style={{ display: 'block', marginBottom: '4px', fontWeight: 500, fontSize: '14px' }}>Приоритет</label>
        <select {...register('priority')} style={{ padding: '8px 12px', border: '1px solid #ddd', borderRadius: '6px', width: '100%' }}>
          <option value="low">Низкий</option>
          <option value="medium">Средний</option>
          <option value="high">Высокий</option>
        </select>
      </div>
      <div style={{ marginBottom: '16px' }}>
        <label style={{ display: 'block', marginBottom: '4px', fontWeight: 500, fontSize: '14px' }}>Дата выполнения</label>
        <input type="date" {...register('dueDate')} style={{ padding: '8px 12px', border: '1px solid #ddd', borderRadius: '6px', width: '100%' }} />
        {errors.dueDate && <p style={{ color: '#e74c3c', fontSize: '13px', marginTop: '4px' }}>{String(errors.dueDate.message)}</p>}
      </div>
      <div style={{ marginBottom: '16px' }}>
        <label style={{ display: 'block', marginBottom: '4px', fontWeight: 500, fontSize: '14px' }}>Исполнитель</label>
        <input {...register('assignee')} style={{ padding: '8px 12px', border: '1px solid #ddd', borderRadius: '6px', width: '100%' }} />
      </div>
      <button type="submit" style={{ background: '#4a6cf7', color: 'white', padding: '8px 20px', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Сохранить</button>
    </form>
  );
}