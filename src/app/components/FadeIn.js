'use client';

import { motion } from 'framer-motion';

export default function FadeIn({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}   // Starts invisible and 50px lower
      whileInView={{ opacity: 1, y: 0 }} // Fades in and moves up
      viewport={{ once: true, margin: "-100px" }} // Triggers when 100px into view
      transition={{ duration: 0.8, ease: "easeOut" }} // Smooth 0.8s animation
    >
      {children}
    </motion.div>
  );
}