import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { db } from '@/lib/db';
import { Task } from '@/types';
import { useTaskStore } from '@/stores/task-store';

export function useTasks() {
  const { filter, sort } = useTaskStore();

  return useQuery({
    queryKey: ['tasks', filter, sort],
    queryFn: async () => {
      let collection = db.tasks.toCollection();

      if (filter.search) {
        collection = collection.filter(task => 
          task.title.toLowerCase().includes(filter.search.toLowerCase()) || 
          (task.description?.toLowerCase().includes(filter.search.toLowerCase()) ?? false)
        );
      }

      if (filter.priorities.length > 0) {
        collection = collection.filter(task => filter.priorities.includes(task.priority));
      }

      if (filter.statuses.length > 0) {
        collection = collection.filter(task => filter.statuses.includes(task.status));
      }

      const tasks = await collection.toArray();

      tasks.sort((a, b) => {
        const valA = a[sort.field];
        const valB = b[sort.field];
        
        if (valA === undefined) return sort.order === 'asc' ? -1 : 1;
        if (valB === undefined) return sort.order === 'asc' ? 1 : -1;

        if (valA < valB) return sort.order === 'asc' ? -1 : 1;
        if (valA > valB) return sort.order === 'asc' ? 1 : -1;
        return 0;
      });

      return tasks;
    },
  });
}

export function useTaskMutations() {
  const queryClient = useQueryClient();

  const addTask = useMutation({
    mutationFn: async (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => {
      const id = crypto.randomUUID();
      const newTask: Task = {
        ...task,
        id,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      await db.tasks.add(newTask);
      return newTask;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    },
  });

  const updateTask = useMutation({
    mutationFn: async ({ id, updates }: { id: string; updates: Partial<Task> }) => {
      await db.tasks.update(id, { ...updates, updatedAt: new Date() });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    },
  });

  const deleteTask = useMutation({
    mutationFn: async (id: string) => {
      await db.tasks.delete(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    },
  });

  return {
    addTask,
    updateTask,
    deleteTask,
  };
}
