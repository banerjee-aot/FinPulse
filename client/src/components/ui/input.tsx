import * as React from 'react';
import { cn } from '@/lib/utils';

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        'flex h-10 w-full rounded-2xl border border-(--border-subtle) bg-(--surface-elevated) px-3.5 py-2 text-sm text-(--text-primary) placeholder:text-(--text-muted) focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-brand-lime',
        className
      )}
      {...props}
    />
  )
);
Input.displayName = 'Input';
