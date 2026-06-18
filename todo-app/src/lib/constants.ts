import { Priority } from '@/types';

export const PRIORITY_COLORS: Record<Priority, string> = {
  low: 'bg-gray-100 text-gray-700 border-gray-200',
  medium: 'bg-amber-100 text-amber-800 border-amber-200',
  high: 'bg-red-100 text-red-800 border-red-200',
  urgent: 'bg-red-500 text-white border-red-600',
};

export const APP_CONFIG = {
  name: 'Todo App',
  version: '1.0.0',
};
