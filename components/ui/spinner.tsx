'use client';

import { motion } from 'framer-motion';

export function Spinner() {
  return (
    <motion.div
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-white/10 border-t-primary"
      animate={{ rotate: 360 }}
      transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
    />
  );
}
