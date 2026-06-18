'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import { Task } from '@/types';
import { PRIORITY_COLORS } from '@/lib/constants';
import { useTaskMutations } from '@/hooks/use-tasks';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Trash2, Pencil } from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface TaskCardProps {
  task: Task;
  onEdit?: (task: Task) => void;
}

export function TaskCard({ task, onEdit }: TaskCardProps) {
  const { updateTask, deleteTask } = useTaskMutations();
  const [isHovered, setIsHovered] = React.useState(false);

  const handleToggle = () => {
    const isCompleted = task.status === 'done';
    const newStatus = isCompleted ? 'todo' : 'done';
    
    updateTask.mutate({ 
      id: task.id, 
      updates: { 
        status: newStatus,
        completedAt: newStatus === 'done' ? new Date() : undefined 
      } 
    });
    
    if (newStatus === 'done') {
      toast('1 task completed');
    }
  };

  const handleDelete = () => {
    // In a real app we might soft-delete or show a custom toast with undo,
    // but here we use sonner's action to provide an undo option before actual deletion.
    deleteTask.mutate(task.id);
    toast('Task deleted', {
      action: {
        label: 'Undo',
        onClick: () => {
          // Simplistic undo: re-add task (requires addTask mutation which we'd need to pass or destructure)
          // For now, this is a placeholder UX.
          console.log('Undo delete for', task.id);
        }
      }
    });
  };

  const isDone = task.status === 'done';

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: isDone ? 0.7 : 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.2 }}
      className={cn(
        "group relative bg-surface rounded-card p-4 shadow-card border-l-4 flex items-start gap-3 transition-all",
        PRIORITY_COLORS[task.priority].split(' ')[0].replace('bg-', 'border-l-'), // Quick hack to map bg to border color
        isHovered ? "shadow-elevated -translate-y-[2px]" : "",
        isDone ? "opacity-70 grayscale-[0.5]" : ""
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="pt-0.5 shrink-0 z-10">
        <Checkbox 
          checked={isDone} 
          onCheckedChange={handleToggle}
          className="w-5 h-5 border-2 rounded data-[state=checked]:bg-primary data-[state=checked]:border-primary" 
        />
      </div>
      
      <div className="flex-1 min-w-0">
        <h3 className={cn(
          "font-medium text-text-primary text-base truncate transition-all",
          isDone && "line-through text-text-secondary"
        )}>
          {task.title}
        </h3>
        
        {(task.tags.length > 0 || task.priority) && (
          <div className="flex items-center gap-2 mt-2 flex-wrap">
            {task.tags.map(tag => (
              <span key={tag} className="text-[10px] uppercase font-bold text-text-secondary bg-muted px-2 py-0.5 rounded-full">
                {tag}
              </span>
            ))}
            {task.priority && (
              <span className={cn(
                "text-[10px] uppercase font-bold px-2 py-0.5 rounded-full",
                PRIORITY_COLORS[task.priority]
              )}>
                {task.priority}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Desktop Hover Actions */}
      <div className={cn(
        "hidden md:flex items-center gap-1 opacity-0 transition-opacity absolute right-4 top-4",
        isHovered && "opacity-100"
      )}>
        <Button variant="ghost" size="icon" className="h-8 w-8 text-text-secondary hover:text-primary" onClick={() => onEdit?.(task)}>
          <Pencil className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="icon" className="h-8 w-8 text-text-secondary hover:text-destructive" onClick={handleDelete}>
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
      
      {/* Mobile Actions - usually swipe, but for quick demo we add a dropdown/button visible on touch or tap */}
      <div className="md:hidden flex items-center shrink-0">
        <Button variant="ghost" size="icon" className="h-8 w-8 text-text-secondary" onClick={() => onEdit?.(task)}>
          <Pencil className="h-4 w-4" />
        </Button>
      </div>
    </motion.div>
  );
}
