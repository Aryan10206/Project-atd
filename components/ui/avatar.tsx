'use client';

import { type HTMLAttributes } from 'react';
import { cn } from '@utils/cn';

interface AvatarProps extends HTMLAttributes<HTMLDivElement> {
  src?: string;
  alt: string;
  fallback?: string;
}

export function Avatar({ src, alt, fallback, className, ...props }: AvatarProps) {
  return (
    <div className={cn('relative inline-flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border border-border bg-card', className)} {...props}>
      {src ? (
        <img alt={alt} src={src} className="h-full w-full object-cover" />
      ) : (
        <span className="text-sm font-semibold text-white/90">{fallback ?? alt.charAt(0)}</span>
      )}
    </div>
  );
}
