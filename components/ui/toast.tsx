'use client';

import * as ToastPrimitive from '@radix-ui/react-toast';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { type ReactNode } from 'react';
import { cn } from '@utils/cn';

interface ToastProps {
  title: string;
  description?: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  action?: ReactNode;
}

export function Toast({ title, description, open, onOpenChange, action }: ToastProps) {
  return (
    <ToastPrimitive.Provider>
      <ToastPrimitive.Root open={open} onOpenChange={onOpenChange} asChild>
        <AnimatePresence>
          {open ? (
            <motion.div
              className="fixed right-6 top-6 z-50 w-[360px] rounded-3xl border border-border bg-card/95 p-4 shadow-glass backdrop-blur-xl"
              initial={{ opacity: 0, x: 24, y: -24 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              exit={{ opacity: 0, x: 24, y: -24 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <ToastPrimitive.Title className="text-sm font-semibold text-foreground">{title}</ToastPrimitive.Title>
                  {description ? <ToastPrimitive.Description className="mt-1 text-sm text-secondary-foreground">{description}</ToastPrimitive.Description> : null}
                </div>
                <ToastPrimitive.Close asChild>
                  <button className="rounded-full border border-border bg-white/5 p-2 text-muted-foreground transition hover:bg-white/10">
                    <X className="h-4 w-4" />
                  </button>
                </ToastPrimitive.Close>
              </div>
              {action ? <div className="mt-4">{action}</div> : null}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </ToastPrimitive.Root>
      <ToastPrimitive.Viewport className="fixed top-0 right-0 z-[100] flex w-[360px] flex-col p-4 gap-3 outline-none" />
    </ToastPrimitive.Provider>
  );
}
