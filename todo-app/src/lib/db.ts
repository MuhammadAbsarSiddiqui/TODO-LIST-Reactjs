import Dexie, { type EntityTable } from 'dexie';
import { Task } from '@/types';

const db = new Dexie('TodoAppDB') as Dexie & {
  tasks: EntityTable<
    Task,
    'id'
  >;
};

db.version(1).stores({
  tasks: 'id, title, status, priority, dueDate, createdAt',
});

export { db };
