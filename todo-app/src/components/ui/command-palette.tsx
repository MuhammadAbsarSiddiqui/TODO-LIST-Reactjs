'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { useTaskStore } from '@/stores/task-store';
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from '@/components/ui/command';
import { Plus, LayoutList, Columns3, CalendarDays, Settings, Tag } from 'lucide-react';
import { DialogTitle } from '@/components/ui/dialog';

export function CommandPalette() {
  const [open, setOpen] = React.useState(false);
  const router = useRouter();
  const { setViewMode } = useTaskStore();

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };

    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, []);

  const runCommand = React.useCallback((command: () => unknown) => {
    setOpen(false);
    command();
  }, []);

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <DialogTitle className="sr-only">Command Palette</DialogTitle>
      <CommandInput placeholder="Type a command or search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Actions">
          <CommandItem onSelect={() => runCommand(() => {
            // Logic to open new task modal globally
            // Since we tied it to local state in page, we could dispatch an event or add to store
            window.dispatchEvent(new KeyboardEvent('keydown', { key: 'n' }));
          })}>
            <Plus className="mr-2 h-4 w-4" />
            <span>New Task</span>
            <kbd className="ml-auto pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground">N</kbd>
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Views">
          <CommandItem onSelect={() => runCommand(() => { setViewMode('list'); router.push('/'); })}>
            <LayoutList className="mr-2 h-4 w-4" />
            <span>List View</span>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => { setViewMode('board'); router.push('/board'); })}>
            <Columns3 className="mr-2 h-4 w-4" />
            <span>Board View</span>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => { setViewMode('calendar'); router.push('/calendar'); })}>
            <CalendarDays className="mr-2 h-4 w-4" />
            <span>Calendar View</span>
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Settings">
          <CommandItem onSelect={() => runCommand(() => {})}>
            <Settings className="mr-2 h-4 w-4" />
            <span>Preferences</span>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
