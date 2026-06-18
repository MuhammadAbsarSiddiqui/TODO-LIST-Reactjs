'use client';
import { LayoutList, Columns3, CalendarDays, Menu } from 'lucide-react';
import { cn } from '@/lib/utils';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function MobileNav() {
  const pathname = usePathname();
  
  return (
    <nav className="md:hidden fixed bottom-0 w-full border-t bg-surface z-50 pb-safe">
      <div className="flex items-center justify-around p-2">
        <Link href="/" className={cn("flex flex-col items-center p-2", pathname === '/' ? "text-primary" : "text-text-muted hover:text-text-primary")}>
          <LayoutList className="w-6 h-6" />
          <span className="text-[10px] mt-1 font-medium">List</span>
        </Link>
        <Link href="/board" className={cn("flex flex-col items-center p-2", pathname === '/board' ? "text-primary" : "text-text-muted hover:text-text-primary")}>
          <Columns3 className="w-6 h-6" />
          <span className="text-[10px] mt-1 font-medium">Board</span>
        </Link>
        <Link href="/calendar" className={cn("flex flex-col items-center p-2", pathname === '/calendar' ? "text-primary" : "text-text-muted hover:text-text-primary")}>
          <CalendarDays className="w-6 h-6" />
          <span className="text-[10px] mt-1 font-medium">Calendar</span>
        </Link>
        <button className="flex flex-col items-center p-2 text-text-muted hover:text-text-primary">
          <Menu className="w-6 h-6" />
          <span className="text-[10px] mt-1 font-medium">Menu</span>
        </button>
      </div>
    </nav>
  );
}
