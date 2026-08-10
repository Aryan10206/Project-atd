'use client';

import { motion } from 'framer-motion';
import { type HTMLAttributes } from 'react';
import { cn } from '@utils/cn';

interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  className?: string;
}

export function Skeleton({ className, ...props }: SkeletonProps) {
  return (
    <motion.div
      className={cn('animate-pulse rounded-xl bg-white/5', className)}
      initial={{ opacity: 0.8 }}
      animate={{ opacity: 0.4 }}
      transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
      {...props}
    />
  );
}
