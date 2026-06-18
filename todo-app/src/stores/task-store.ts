import { create } from 'zustand';
import { TaskFilter, TaskSort, ViewMode } from '@/types';

interface TaskStore {
  // UI State
  viewMode: ViewMode;
  sidebarOpen: boolean;
  selectedTaskIds: string[];

  // Filters
  filter: TaskFilter;
  sort: TaskSort;

  // Actions
  setViewMode: (mode: ViewMode) => void;
  toggleSidebar: () => void;
  setFilter: (filter: Partial<TaskFilter>) => void;
  setSort: (sort: TaskSort) => void;
  selectTask: (id: string) => void;
  selectAll: (ids: string[]) => void;
  clearSelection: () => void;
}

export const useTaskStore = create<TaskStore>((set) => ({
  viewMode: 'list',
  sidebarOpen: true,
  selectedTaskIds: [],

  filter: {
    search: '',
    priorities: [],
    statuses: [],
    tags: [],
  },
  
  sort: {
    field: 'createdAt',
    order: 'desc',
  },

  setViewMode: (mode) => set({ viewMode: mode }),
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  
  setFilter: (newFilter) => set((state) => ({
    filter: { ...state.filter, ...newFilter }
  })),
  
  setSort: (sort) => set({ sort }),
  
  selectTask: (id) => set((state) => ({
    selectedTaskIds: state.selectedTaskIds.includes(id)
      ? state.selectedTaskIds.filter(tId => tId !== id)
      : [...state.selectedTaskIds, id]
  })),
  
  selectAll: (ids) => set({ selectedTaskIds: ids }),
  clearSelection: () => set({ selectedTaskIds: [] }),
}));
