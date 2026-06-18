export type Priority = 'low' | 'medium' | 'high' | 'urgent';
export type Status = 'todo' | 'in-progress' | 'done' | 'archived';
export type ViewMode = 'list' | 'board' | 'calendar';
export type SortField = 'createdAt' | 'dueDate' | 'priority' | 'title';
export type SortOrder = 'asc' | 'desc';

export interface Subtask {
  id: string;
  title: string;
  completed: boolean;
  createdAt: Date;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  priority: Priority;
  status: Status;
  dueDate?: Date;
  tags: string[];
  subtasks: Subtask[];
  createdAt: Date;
  updatedAt: Date;
  completedAt?: Date;
}

export interface TaskFilter {
  search: string;
  priorities: Priority[];
  statuses: Status[];
  tags: string[];
  dateRange?: { from: Date; to: Date };
}

export interface TaskSort {
  field: SortField;
  order: SortOrder;
}
