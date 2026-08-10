import { type HTMLAttributes } from 'react';

interface SectionHeaderProps extends HTMLAttributes<HTMLDivElement> {
  title: string;
  description: string;
}

export function SectionHeader({ title, description, className = '', ...props }: SectionHeaderProps) {
  return (
    <div className={['max-w-3xl space-y-4', className].join(' ')} {...props}>
      <p className="text-sm uppercase tracking-[0.24em] text-secondary-foreground">Studio UI</p>
      <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      <p className="max-w-2xl text-base leading-7 text-muted-foreground">{description}</p>
    </div>
  );
}
