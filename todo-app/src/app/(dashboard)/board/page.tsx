'use client';
import { KanbanBoard } from '@/components/tasks/kanban-board';

export default function BoardPage() {
  return (
    <div className="h-full flex flex-col">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-text-primary">Kanban Board</h1>
        <p className="text-text-secondary">Drag and drop tasks between columns.</p>
      </div>
      <div className="flex-1 overflow-hidden">
        <KanbanBoard />
      </div>
    </div>
  );
}
