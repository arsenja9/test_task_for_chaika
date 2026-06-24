import type { ReactNode } from 'react';

import { cn } from '@/shared/lib/cn';

interface FieldShellProps {
  icon: ReactNode;
  label: string;
  children: ReactNode;
  className?: string;
  invalid?: boolean;
}

export function FieldShell({ icon, label, children, className, invalid = false }: FieldShellProps) {
  return (
    <label
      className={cn(
        'flex min-h-18 items-center gap-3 rounded-2xl border bg-white px-4 transition focus-within:ring-3',
        invalid
          ? 'border-error focus-within:ring-error/10'
          : 'border-line focus-within:border-sage focus-within:ring-sage/15',
        className,
      )}
    >
      <span className="text-forest">{icon}</span>
      <span className="min-w-0 flex-1">
        <span className="block text-[0.68rem] font-bold tracking-[0.1em] text-muted uppercase">{label}</span>
        {children}
      </span>
    </label>
  );
}
