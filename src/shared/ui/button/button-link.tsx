import type { AnchorHTMLAttributes } from 'react';

import { cn } from '@/shared/lib/cn';

export function ButtonLink({ className, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      className={cn(
        'inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-ink px-5 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(20,39,34,0.18)] transition hover:bg-forest',
        className,
      )}
      {...props}
    />
  );
}
