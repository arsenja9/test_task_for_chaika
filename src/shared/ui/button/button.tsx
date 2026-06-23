import type { ButtonHTMLAttributes } from 'react';

import { cn } from '@/shared/lib/cn';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
}

const variants = {
  primary: 'bg-ink text-white shadow-[0_8px_24px_rgba(20,39,34,0.18)] hover:bg-forest',
  secondary: 'border border-line bg-white text-ink hover:border-sage hover:bg-mist',
  ghost: 'text-ink hover:bg-mist',
} as const;

export function Button({ className, type = 'button', variant = 'primary', ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-45',
        variants[variant],
        className,
      )}
      type={type}
      {...props}
    />
  );
}
