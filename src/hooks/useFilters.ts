import { useMemo } from 'react';

export function useFilters(cards: any[], search: string, statusFilter: string, priorityFilter: string, sortBy: string) {
  return useMemo(() => {
    let result = cards;

    if (search) {
      const lower = search.toLowerCase();
      result = result.filter((c: any) => c.title.toLowerCase().includes(lower));
    }

    if (statusFilter !== 'all') {
      result = result.filter((c: any) => c.status === statusFilter);
    }

    if (priorityFilter !== 'all') {
      result = result.filter((c: any) => c.priority === priorityFilter);
    }

    if (sortBy === 'dueDate') {
      result = [...result].sort((a: any, b: any) => a.dueDate.localeCompare(b.dueDate));
    } else if (sortBy === 'priority') {
      const order: any = { high: 0, medium: 1, low: 2 };
      result = [...result].sort((a: any, b: any) => order[a.priority] - order[b.priority]);
    } else if (sortBy === 'title') {
      result = [...result].sort((a: any, b: any) => a.title.localeCompare(b.title));
    }

    return result;
  }, [cards, search, statusFilter, priorityFilter, sortBy]);
}