'use client';

import { type TextareaHTMLAttributes, forwardRef } from 'react';
import { cn } from '@utils/cn';

interface FormTextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
}

const FormTextarea = forwardRef<HTMLTextAreaElement, FormTextareaProps>(({ label, id, error, className, ...props }, ref) => {
  return (
    <label className="block text-sm text-white/80">
      <span className="mb-2 block text-sm font-medium text-white">{label}</span>
      <textarea
        id={id}
        ref={ref}
        className={cn(
          'min-h-[120px] w-full rounded-2xl border border-white/10 bg-[#0c1327] px-4 py-3 text-sm text-white placeholder:text-muted-foreground transition duration-200 ease-smooth focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20',
          error && 'border-red-400/30 focus:border-red-300 focus:ring-red-300/20',
          className
        )}
        {...props}
      />
      {error ? <p className="mt-2 text-sm text-red-300">{error}</p> : null}
    </label>
  );
});
FormTextarea.displayName = 'FormTextarea';

export { FormTextarea };
