'use client';

import * as TabsPrimitive from '@radix-ui/react-tabs';
import { motion } from 'framer-motion';
import { type ReactNode } from 'react';
import { cn } from '@utils/cn';

interface TabsProps {
  defaultValue: string;
  children: ReactNode;
  className?: string;
}

export function Tabs({ defaultValue, children, className }: TabsProps) {
  return (
    <TabsPrimitive.Root defaultValue={defaultValue} className={cn('space-y-4', className)}>
      {children}
    </TabsPrimitive.Root>
  );
}

export function TabsList({ children }: { children: ReactNode }) {
  return <TabsPrimitive.List className="grid gap-2 rounded-2xl border border-border bg-card/80 p-1">{children}</TabsPrimitive.List>;
}

interface TabsTriggerProps {
  value: string;
  children: ReactNode;
}

export function TabsTrigger({ value, children }: TabsTriggerProps) {
  return (
    <TabsPrimitive.Trigger
      value={value}
      className="inline-flex shrink-0 items-center justify-center rounded-2xl px-4 py-2 text-sm font-medium text-muted-foreground transition hover:text-foreground data-[state=active]:bg-[#141c34] data-[state=active]:text-foreground"
    >
      {children}
    </TabsPrimitive.Trigger>
  );
}

interface TabsContentProps {
  value: string;
  children: ReactNode;
}

export function TabsContent({ value, children }: TabsContentProps) {
  return (
    <TabsPrimitive.Content
      value={value}
      className="rounded-3xl border border-border bg-card/90 p-6 shadow-soft"
    >
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}>
        {children}
      </motion.div>
    </TabsPrimitive.Content>
  );
}
