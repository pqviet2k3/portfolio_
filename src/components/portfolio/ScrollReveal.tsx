'use client';

import { motion } from 'framer-motion';

export function ScrollReveal(props: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.55, delay: props.delay ?? 0, ease: 'easeOut' }}
      className={props.className}
    >
      {props.children}
    </motion.div>
  );
}
