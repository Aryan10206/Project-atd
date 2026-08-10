'use client';

import { type ReactNode } from 'react';
import { cn } from '@utils/cn';

interface EmptyStateProps {
  title: string;
  description: string;
  action?: ReactNode;
  icon?: ReactNode;
}

export function EmptyState({ title, description, action, icon }: EmptyStateProps) {
  return (
    <div className="rounded-[32px] border border-border bg-card/85 p-10 text-center shadow-soft backdrop-blur-xl">
      {icon ? <div className="mx-auto mb-6 inline-flex h-16 w-16 items-center justify-center rounded-3xl bg-white/5 text-primary">{icon}</div> : null}
      <div className="space-y-3">
        <h3 className="text-xl font-semibold">{title}</h3>
        <p className="text-sm leading-6 text-secondary-foreground">{description}</p>
      </div>
      {action ? <div className="mt-8 flex justify-center">{action}</div> : null}
    </div>
  );
}
