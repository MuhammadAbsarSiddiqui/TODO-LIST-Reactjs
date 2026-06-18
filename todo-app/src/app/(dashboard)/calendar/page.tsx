'use client';
import * as React from 'react';
import { Calendar } from '@/components/ui/calendar';
import { useTasks } from '@/hooks/use-tasks';
import { TaskCard } from '@/components/tasks/task-card';
import { isSameDay, format } from 'date-fns';

export default function CalendarPage() {
  const [date, setDate] = React.useState<Date | undefined>(new Date());
  const { data: tasks } = useTasks();

  const selectedDateTasks = React.useMemo(() => {
    if (!date || !tasks) return [];
    return tasks.filter(t => t.dueDate && isSameDay(new Date(t.dueDate), date));
  }, [date, tasks]);

  return (
    <div className="h-full flex flex-col md:flex-row gap-6">
      <div className="md:w-80 shrink-0">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-text-primary">Calendar</h1>
          <p className="text-text-secondary">View tasks by due date.</p>
        </div>
        <div className="bg-surface rounded-card p-4 shadow-card inline-block">
          <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            className="rounded-md border-transparent"
          />
        </div>
      </div>
      
      <div className="flex-1 flex flex-col">
        <h2 className="text-xl font-semibold mb-4 text-text-primary">
          Tasks for {date ? format(date, 'MMMM d, yyyy') : 'Selected Date'}
        </h2>
        {selectedDateTasks.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-text-muted mt-10">
            <p>No tasks due on this date.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {selectedDateTasks.map(task => (
              <TaskCard key={task.id} task={task} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
