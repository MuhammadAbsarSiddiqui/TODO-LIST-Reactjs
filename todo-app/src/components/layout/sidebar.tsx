'use client';
import { useTaskStore } from '@/stores/task-store';
import { LayoutList, Columns3, CalendarDays, Settings, Tag, Menu } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function Sidebar() {
  const { sidebarOpen } = useTaskStore();
  const pathname = usePathname();

  return (
    <aside className={cn(
      "hidden md:flex flex-col border-r bg-surface transition-all duration-300",
      sidebarOpen ? "w-64" : "w-16"
    )}>
      <div className="p-4 border-b flex items-center gap-3">
        <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-white font-bold">
          T
        </div>
        {sidebarOpen && <span className="font-bold text-lg text-text-primary">Todo App</span>}
      </div>
      
      <div className="flex-1 py-4 overflow-y-auto">
        <nav className="space-y-1 px-2">
          <Link href="/">
            <Button variant="ghost" className={cn("w-full justify-start", pathname === '/' ? 'bg-muted' : 'text-muted-foreground')}>
              <LayoutList className="w-5 h-5 mr-3" />
              {sidebarOpen && <span>List</span>}
            </Button>
          </Link>
          <Link href="/board">
            <Button variant="ghost" className={cn("w-full justify-start", pathname === '/board' ? 'bg-muted text-foreground' : 'text-muted-foreground')}>
              <Columns3 className="w-5 h-5 mr-3" />
              {sidebarOpen && <span>Board</span>}
            </Button>
          </Link>
          <Link href="/calendar">
            <Button variant="ghost" className={cn("w-full justify-start", pathname === '/calendar' ? 'bg-muted text-foreground' : 'text-muted-foreground')}>
              <CalendarDays className="w-5 h-5 mr-3" />
              {sidebarOpen && <span>Calendar</span>}
            </Button>
          </Link>
        </nav>
        
        {sidebarOpen && (
          <div className="mt-8 px-4">
            <h3 className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">Smart Lists</h3>
            <nav className="space-y-1">
              <Button variant="ghost" size="sm" className="w-full justify-start text-muted-foreground">
                <Tag className="w-4 h-4 mr-2" />
                <span>Priority</span>
              </Button>
            </nav>
          </div>
        )}
      </div>

      <div className="p-4 border-t">
        <Button variant="ghost" className="w-full justify-start">
          <Settings className="w-5 h-5 mr-3" />
          {sidebarOpen && <span>Settings</span>}
        </Button>
      </div>
    </aside>
  );
}
