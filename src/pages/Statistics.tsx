import React from 'react';
import { useSelector } from 'react-redux';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import { format, subDays } from 'date-fns';

export function Statistics() {
  const cards = useSelector((state: any) => state.cards.items);

  const statusData = [
    { name: 'To Do', value: cards.filter((c: any) => c.status === 'todo').length },
    { name: 'In Progress', value: cards.filter((c: any) => c.status === 'inProgress').length },
    { name: 'Done', value: cards.filter((c: any) => c.status === 'done').length },
  ];

  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const d = subDays(new Date(), 6 - i);
    return format(d, 'yyyy-MM-dd');
  });
  const dailyData = last7Days.map((date) => ({
    date,
    count: cards.filter((c: any) => c.dueDate === date).length,
  }));

  const colors = ['#ff6b6b', '#feca57', '#48dbfb'];

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Статистика</h1>
      <div className="flex flex-wrap gap-8">
        <div>
          <h3 className="font-semibold">Распределение по статусам</h3>
          <PieChart width={300} height={300}>
            <Pie data={statusData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100}>
              {statusData.map((_, index) => (
                <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </div>
        <div>
          <h3 className="font-semibold">Карточки по дням (последние 7 дней)</h3>
          <BarChart width={400} height={300} data={dailyData}>
            <XAxis dataKey="date" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Bar dataKey="count" fill="#8884d8" />
          </BarChart>
        </div>
      </div>
    </div>
  );
}