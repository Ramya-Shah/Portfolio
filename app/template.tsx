'use client';

import { motion, useReducedMotion } from 'framer-motion';

// Slide-in only: content stays visible in the server HTML (no opacity:0),
// so the largest paint doesn't wait for JavaScript to hydrate.
export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { y: 12 }}
      animate={{ y: 0 }}
      transition={{ ease: 'easeOut', duration: 0.4 }}
    >
      {children}
    </motion.div>
  );
}
