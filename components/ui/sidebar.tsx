'use client';

import { motion } from 'framer-motion';
import { type ReactNode } from 'react';
import { cn } from '@utils/cn';

interface SidebarProps {
  children: ReactNode;
  className?: string;
}

export function Sidebar({ children, className }: SidebarProps) {
  return (
    <motion.aside
      initial={{ opacity: 0, x: -24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className={cn('flex h-full flex-col gap-4 rounded-[28px] border border-border bg-card/85 p-5 shadow-soft backdrop-blur-xl', className)}
    >
      {children}
    </motion.aside>
  );
}

interface SidebarSectionProps {
  title: string;
  children: ReactNode;
}

export function SidebarSection({ title, children }: SidebarSectionProps) {
  return (
    <div className="space-y-3">
      <p className="text-xs uppercase tracking-[0.24em] text-secondary-foreground">{title}</p>
      <div className="space-y-2">{children}</div>
    </div>
  );
}

interface SidebarItemProps {
  children: ReactNode;
  active?: boolean;
}

export function SidebarItem({ children, active = false }: SidebarItemProps) {
  return (
    <div className={cn('rounded-2xl px-4 py-3 text-sm transition hover:bg-white/5', active && 'bg-white/10 text-white')}>
      {children}
    </div>
  );
}
