'use client';

import * as React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Priority, Task } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useTaskMutations } from '@/hooks/use-tasks';
import { toast } from 'sonner';

const taskSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().optional(),
  priority: z.enum(['low', 'medium', 'high', 'urgent']),
  tags: z.array(z.string()),
  dueDate: z.date().optional(),
});

type TaskFormValues = z.infer<typeof taskSchema>;

interface TaskFormProps {
  initialData?: Task;
  onSuccess?: () => void;
  onCancel?: () => void;
}

export function TaskForm({ initialData, onSuccess, onCancel }: TaskFormProps) {
  const { addTask, updateTask } = useTaskMutations();
  
  const form = useForm<TaskFormValues>({
    resolver: zodResolver(taskSchema),
    defaultValues: {
      title: initialData?.title || '',
      description: initialData?.description || '',
      priority: initialData?.priority || 'low',
      tags: initialData?.tags || [],
      dueDate: initialData?.dueDate,
    },
  });

  // Lightweight NLP parser
  const parseInput = (value: string) => {
    let newPriority: Priority | null = null;
    let newTags: string[] = [];
    let title = value;

    // Parse !priority
    const priorityMatch = value.match(/!(low|medium|high|urgent)\b/i);
    if (priorityMatch) {
      newPriority = priorityMatch[1].toLowerCase() as Priority;
      title = title.replace(priorityMatch[0], '').trim();
    }

    // Parse #tags
    const tagMatches = value.match(/#(\w+)/g);
    if (tagMatches) {
      newTags = tagMatches.map(t => t.substring(1).toLowerCase());
      tagMatches.forEach(t => {
        title = title.replace(t, '').trim();
      });
    }

    if (newPriority) form.setValue('priority', newPriority);
    if (newTags.length > 0) {
      const currentTags = form.getValues('tags');
      const uniqueTags = Array.from(new Set([...currentTags, ...newTags]));
      form.setValue('tags', uniqueTags);
    }
    
    // Update title removing the parsed elements
    if (title !== value) {
        // We only strip out tags/priority if they are typed at the end usually, but here we just update title
        // In a real sophisticated parser, we might only parse on blur or submit. 
        // For simplicity, we just watch the title change.
    }
  };

  const onSubmit = async (data: TaskFormValues) => {
    // Run parser one last time on the raw title to ensure any tags typed aren't part of the title
    let cleanTitle = data.title;
    const priorityMatch = cleanTitle.match(/!(low|medium|high|urgent)\b/i);
    if (priorityMatch) cleanTitle = cleanTitle.replace(priorityMatch[0], '').trim();
    const tagMatches = cleanTitle.match(/#(\w+)/g);
    if (tagMatches) {
      tagMatches.forEach(t => { cleanTitle = cleanTitle.replace(t, '').trim(); });
      const newTags = tagMatches.map(t => t.substring(1).toLowerCase());
      data.tags = Array.from(new Set([...data.tags, ...newTags]));
    }
    
    if (priorityMatch) {
      data.priority = priorityMatch[1].toLowerCase() as Priority;
    }

    if (initialData) {
      updateTask.mutate(
        { id: initialData.id, updates: { ...data, title: cleanTitle } },
        {
          onSuccess: () => {
            toast.success('Task updated');
            onSuccess?.();
          }
        }
      );
    } else {
      addTask.mutate(
        { ...data, title: cleanTitle, status: 'todo', subtasks: [] },
        {
          onSuccess: () => {
            toast.success('Task created successfully');
            onSuccess?.();
          }
        }
      );
    }
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <Input
          {...form.register('title')}
          placeholder="What needs to be done? (try adding #work or !high)"
          className="text-lg border-transparent px-0 bg-transparent focus-visible:ring-0 shadow-none font-medium placeholder:font-normal"
          autoFocus
          onChange={(e) => {
            form.setValue('title', e.target.value);
            parseInput(e.target.value);
          }}
        />
        {form.formState.errors.title && (
          <p className="text-destructive text-sm mt-1">{form.formState.errors.title.message}</p>
        )}
      </div>

      <div className="flex flex-wrap gap-2 pt-2 border-t">
        <select
          {...form.register('priority')}
          className="text-sm rounded-md border border-input bg-background px-3 py-1 text-text-primary"
        >
          <option value="low">Low Priority</option>
          <option value="medium">Medium Priority</option>
          <option value="high">High Priority</option>
          <option value="urgent">Urgent</option>
        </select>
        
        {/* We would add DatePicker here when calendar is ready */}
      </div>

      <div className="flex gap-2 text-sm text-text-secondary">
        Tags: {form.watch('tags').join(', ') || 'none'}
      </div>

      <div className="flex justify-end gap-2 pt-4">
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" className="bg-primary hover:bg-primary-hover text-white">
          {initialData ? 'Save Changes' : 'Add Task'}
        </Button>
      </div>
    </form>
  );
}
