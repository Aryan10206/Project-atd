import { cva, type VariantProps } from 'class-variance-authority';
import { type TextareaHTMLAttributes, forwardRef } from 'react';
import { cn } from '@utils/cn';

const textareaVariants = cva(
  'min-h-[120px] w-full rounded-xl border border-border bg-[#0b1226] px-4 py-3 text-sm leading-6 text-foreground transition duration-250 ease-smooth focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-50',
  {
    variants: {
      variant: {
        default: '',
        ghost: 'bg-transparent border-transparent focus:border-primary'
      }
    },
    defaultVariants: {
      variant: 'default'
    }
  }
);

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement>, VariantProps<typeof textareaVariants> {}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(({ className, variant, ...props }, ref) => {
  return <textarea ref={ref} className={cn(textareaVariants({ variant, className }))} {...props} />;
});
Textarea.displayName = 'Textarea';

export { Textarea, textareaVariants };
