"use client";

"use client";

import { cva, type VariantProps } from 'class-variance-authority';
import { Slot } from '@radix-ui/react-slot';
import { motion } from 'framer-motion';
import { type ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '@utils/cn';

const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold transition duration-250 ease-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary: 'bg-primary text-white shadow-[0_20px_60px_rgba(109,94,245,0.16)] hover:bg-[#5d52e5] focus-visible:ring-primary/70',
        secondary: 'border border-border bg-card text-foreground hover:border-[#434862] hover:bg-[#111827]/95 focus-visible:ring-secondary/60',
        outline: 'border border-border bg-transparent text-foreground hover:border-[#4b5563] hover:bg-white/5',
        ghost: 'bg-transparent text-foreground hover:bg-white/5',
        destructive: 'bg-red-500 text-white shadow-[0_20px_60px_rgba(239,68,68,0.16)] hover:bg-red-400'
      },
      size: {
        default: 'h-11 px-5',
        sm: 'h-10 px-4 text-sm',
        lg: 'h-12 px-6 text-base'
      }
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default'
    }
  }
);

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const MotionButton = motion.button;

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const classes = buttonVariants({ variant, size, className });

    if (asChild) {
      return <Slot className={cn(classes)} ref={ref} {...props} />;
    }

    return (
      <MotionButton
        className={cn(classes)}
        ref={ref}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
