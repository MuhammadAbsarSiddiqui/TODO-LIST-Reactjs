'use client';

import * as React from 'react';
import { useTasks, useTaskMutations } from '@/hooks/use-tasks';
import { TaskCard } from '@/components/tasks/task-card';
import { Status, Task } from '@/types';
import {
  DndContext,
  DragOverlay,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragStartEvent,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

const COLUMNS: { id: Status; title: string }[] = [
  { id: 'todo', title: 'To Do' },
  { id: 'in-progress', title: 'In Progress' },
  { id: 'done', title: 'Done' },
  { id: 'archived', title: 'Archived' },
];

export function KanbanBoard() {
  const { data: tasks, isLoading } = useTasks();
  const { updateTask } = useTaskMutations();
  const [activeId, setActiveId] = React.useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 }, // Prevents accidental drag on click
    }),
    useSensor(KeyboardSensor)
  );

  const activeTask = React.useMemo(
    () => tasks?.find((t) => t.id === activeId),
    [activeId, tasks]
  );

  if (isLoading) return <div className="text-text-muted">Loading board...</div>;

  function handleDragStart(event: DragStartEvent) {
    setActiveId(event.active.id as string);
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    // Check if dragging over a column
    const overColumnId = COLUMNS.find((col) => col.id === overId)?.id;
    
    // Check if dragging over another task
    const overTask = tasks?.find((t) => t.id === overId);
    
    const newStatus = overColumnId || overTask?.status;

    if (newStatus && activeTask && activeTask.status !== newStatus) {
      updateTask.mutate({
        id: activeTask.id,
        updates: { 
          status: newStatus as Status,
          completedAt: newStatus === 'done' ? new Date() : undefined
        },
      });
    }

    setActiveId(null);
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="flex h-full gap-4 overflow-x-auto pb-4 snap-x">
        {COLUMNS.map((column) => {
          const columnTasks = tasks?.filter((t) => t.status === column.id) || [];
          return (
            <div key={column.id} className="min-w-[300px] w-[300px] bg-muted/30 rounded-xl p-4 flex flex-col snap-center h-full">
              <h2 className="font-semibold text-text-primary mb-4 flex items-center justify-between">
                {column.title}
                <span className="text-xs bg-muted text-text-secondary px-2 py-1 rounded-full">
                  {columnTasks.length}
                </span>
              </h2>
              
              <SortableContext
                id={column.id}
                items={columnTasks.map((t) => t.id)}
                strategy={verticalListSortingStrategy}
              >
                <div className="flex-1 overflow-y-auto space-y-3 pb-2">
                  {columnTasks.map((task) => (
                    <SortableTaskCard key={task.id} id={task.id} task={task} />
                  ))}
                </div>
              </SortableContext>
            </div>
          );
        })}
      </div>

      <DragOverlay>
        {activeTask ? <div className="rotate-2 scale-105 opacity-90"><TaskCard task={activeTask} /></div> : null}
      </DragOverlay>
    </DndContext>
  );
}

function SortableTaskCard({ id, task }: { id: string; task: Task }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.3 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners} className="touch-none">
      <TaskCard task={task} />
    </div>
  );
}
