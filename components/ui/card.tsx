import { motion } from 'framer-motion';
import { cn } from '@utils/cn';
import { type HTMLAttributes } from 'react';

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className={cn('rounded-xl border border-border bg-card/85 shadow-glass backdrop-blur-xl', className)}
      {...props}
    />
  );
}
