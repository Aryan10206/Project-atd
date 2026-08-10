import { type ReactNode } from 'react';
import { cn } from '@utils/cn';

interface NavbarProps {
  logo: ReactNode;
  actions?: ReactNode;
  className?: string;
}

export function Navbar({ logo, actions, className }: NavbarProps) {
  return (
    <header className={cn('flex items-center justify-between rounded-[28px] border border-border bg-card/85 px-6 py-4 shadow-soft backdrop-blur-xl', className)}>
      <div className="flex items-center gap-4">{logo}</div>
      {actions ? <div className="flex items-center gap-3">{actions}</div> : null}
    </header>
  );
}
