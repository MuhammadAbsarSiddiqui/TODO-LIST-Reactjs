'use client';
import { Menu, Search, Plus } from 'lucide-react';
import { useTaskStore } from '@/stores/task-store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function TopBar() {
  const { toggleSidebar, filter, setFilter } = useTaskStore();

  return (
    <header className="h-16 border-b bg-surface flex items-center justify-between px-4 sticky top-0 z-40">
      <div className="flex items-center flex-1">
        <Button variant="ghost" size="icon" onClick={toggleSidebar} className="hidden md:flex mr-4">
          <Menu className="w-5 h-5" />
        </Button>
        <div className="md:hidden font-bold text-lg mr-4 text-text-primary">
          Todo App
        </div>
        
        <div className="relative max-w-md w-full hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
          <Input 
            placeholder="Search tasks..." 
            className="pl-9 bg-background/50 border-transparent focus:bg-surface focus:border-ring w-full"
            value={filter.search}
            onChange={(e) => setFilter({ search: e.target.value })}
          />
        </div>
      </div>
      
      <div className="flex items-center gap-2">
        <Button size="icon" variant="ghost" className="sm:hidden">
          <Search className="w-5 h-5" />
        </Button>
        <Button className="hidden sm:flex gap-2 bg-primary hover:bg-primary-hover text-white rounded-button">
          <Plus className="w-4 h-4" />
          <span>Add Task</span>
        </Button>
      </div>
    </header>
  );
}
