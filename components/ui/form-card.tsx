'use client';

import { type ReactNode } from 'react';
import { cn } from '@utils/cn';

interface FormCardProps {
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
}

export function FormCard({ title, description, children, className }: FormCardProps) {
  return (
    <div className={cn('relative z-10 w-full max-w-md rounded-[3rem] border border-white/10 bg-[#091026]/95 p-10 shadow-soft backdrop-blur-2xl', className)}>
      <div className="mb-8 space-y-3">
        <p className="text-sm uppercase tracking-[0.32em] text-secondary-foreground">AI Content Studio</p>
        <h1 className="text-3xl font-semibold text-white">{title}</h1>
        {description ? <p className="text-sm leading-7 text-muted-foreground">{description}</p> : null}
      </div>
      {children}
    </div>
  );
}
