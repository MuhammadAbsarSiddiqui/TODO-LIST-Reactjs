'use client';

import * as React from 'react';
import { useTasks } from '@/hooks/use-tasks';
import { TaskCard } from '@/components/tasks/task-card';
import { TaskForm } from '@/components/tasks/task-form';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';

export default function DashboardPage() {
  const { data: tasks, isLoading } = useTasks();
  const [isAddOpen, setIsAddOpen] = React.useState(false);

  return (
    <div className="h-full flex flex-col">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Today&apos;s Tasks</h1>
          <p className="text-text-secondary">You have {tasks?.filter(t => t.status !== 'done').length || 0} tasks to complete.</p>
        </div>
        
        {/* Desktop Add Button (we also have one in TopBar, but good for demo) */}
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger>
            <Button className="hidden md:flex gap-2 bg-primary hover:bg-primary-hover text-white rounded-button">
              <Plus className="w-4 h-4" />
              <span>New Task</span>
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Add New Task</DialogTitle>
            </DialogHeader>
            <TaskForm onSuccess={() => setIsAddOpen(false)} onCancel={() => setIsAddOpen(false)} />
          </DialogContent>
        </Dialog>
      </div>

      {isLoading ? (
        <div className="flex-1 flex items-center justify-center text-text-muted">Loading tasks...</div>
      ) : tasks?.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center">
          <div className="w-32 h-32 mb-4 opacity-50 bg-primary-light rounded-full flex items-center justify-center">
            <span className="text-4xl">📝</span>
          </div>
          <h2 className="text-lg font-medium text-text-primary mb-2">No tasks yet!</h2>
          <p className="text-text-secondary text-center max-w-sm mb-6">
            Tap the + button to add your first task and start getting things done.
          </p>
        </div>
      ) : (
        <div className="space-y-3 pb-8">
          <AnimatePresence>
            {tasks?.map(task => (
              <TaskCard key={task.id} task={task} />
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
