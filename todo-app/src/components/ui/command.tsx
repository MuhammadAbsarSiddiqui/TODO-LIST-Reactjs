/* eslint-disable @typescript-eslint/no-explicit-any */
import * as React from 'react';

// Stub for Command component since shadcn registry is down
export const Command = React.forwardRef<any, any>((props, ref) => <div ref={ref} {...props} />);
Command.displayName = 'Command';

export const CommandDialog = ({ children, open, onOpenChange }: any) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[20vh] bg-black/50">
      <div className="bg-surface rounded-lg shadow-elevated w-full max-w-md overflow-hidden relative">
        <button onClick={() => onOpenChange(false)} className="absolute top-4 right-4 z-10 text-text-secondary">x</button>
        {children}
      </div>
    </div>
  );
};

export const CommandInput = (props: any) => <input className="w-full p-4 bg-transparent border-b outline-none text-text-primary" {...props} />;
export const CommandList = ({ children }: any) => <div className="max-h-[300px] overflow-y-auto p-2">{children}</div>;
export const CommandEmpty = ({ children }: any) => <div className="p-4 text-center text-text-muted text-sm">{children}</div>;
export const CommandGroup = ({ heading, children }: any) => (
  <div className="mb-2">
    <div className="px-2 py-1.5 text-xs font-semibold text-text-muted">{heading}</div>
    {children}
  </div>
);
export const CommandItem = ({ onSelect, children }: any) => (
  <div 
    onClick={() => onSelect?.()} 
    className="flex items-center px-2 py-1.5 text-sm rounded-md cursor-pointer hover:bg-muted text-text-primary"
  >
    {children}
  </div>
);
export const CommandSeparator = () => <div className="h-px bg-border my-1" />;
