import { z } from 'zod';

export const cardSchema = z.object({
  title: z.string().min(3, 'Минимум 3 символа'),
  description: z.string().optional(),
  priority: z.enum(['low', 'medium', 'high']),
  dueDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Неверный формат (ГГГГ-ММ-ДД)'),
  assignee: z.string().optional(),
});

export type CardFormData = z.infer<typeof cardSchema>;