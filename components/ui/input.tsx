import { cva, type VariantProps } from 'class-variance-authority';
import { type InputHTMLAttributes, forwardRef } from 'react';
import { cn } from '@utils/cn';

const inputVariants = cva(
  'flex h-11 w-full rounded-xl border border-border bg-[#0b1226] px-4 text-sm text-foreground transition duration-250 ease-smooth placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-50',
  {
    variants: {
      variant: {
        default: '',
        secondary: 'bg-card/80',
        ghost: 'bg-transparent border-transparent focus:border-primary'
      }
    },
    defaultVariants: {
      variant: 'default'
    }
  }
);

export interface InputProps extends InputHTMLAttributes<HTMLInputElement>, VariantProps<typeof inputVariants> {}

const Input = forwardRef<HTMLInputElement, InputProps>(({ className, variant, ...props }, ref) => {
  return <input ref={ref} className={cn(inputVariants({ variant, className }))} {...props} />;
});
Input.displayName = 'Input';

export { Input, inputVariants };
