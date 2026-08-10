import { cva, type VariantProps } from 'class-variance-authority';
import { type HTMLAttributes } from 'react';
import { cn } from '@utils/cn';

const badgeVariants = cva(
  'inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] ring-1 ring-inset',
  {
    variants: {
      variant: {
        default: 'bg-white/5 text-foreground ring-white/10',
        secondary: 'bg-[#111827] text-muted-foreground ring-border',
        accent: 'bg-accent text-accent-foreground ring-accent/20',
        outline: 'bg-transparent text-foreground ring-border'
      }
    },
    defaultVariants: {
      variant: 'default'
    }
  }
);

interface BadgeProps extends HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant, className }))} {...props} />;
}
