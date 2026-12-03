// src/components/ui/badge.tsx
import { cva, type VariantProps } from 'class-variance-authority';
import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

export const badgeVariants = cva(
  'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium',
  {
    variants: {
      tone: {
        neutral: 'bg-muted text-muted-foreground',
        brand: 'bg-primary/10 text-primary',
        saved: 'bg-status-saved/15 text-status-saved',
        applied: 'bg-status-applied/15 text-status-applied',
        interview: 'bg-status-interview/15 text-status-interview',
        offer: 'bg-status-offer/15 text-status-offer',
        rejected: 'bg-status-rejected/15 text-status-rejected',
      },
    },
    defaultVariants: { tone: 'neutral' },
  },
);

type BadgeProps = HTMLAttributes<HTMLSpanElement> & VariantProps<typeof badgeVariants>;

export function Badge({ className, tone, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ tone }), className)} {...props} />;
}