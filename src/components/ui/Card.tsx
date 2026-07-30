import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  dark?: boolean;
}

export default function Card({ children, className = '', hover = true, dark = false }: CardProps) {
  return (
    <motion.div
      className={`rounded-2xl overflow-hidden ${dark ? 'bg-[#0D0D0D] border border-white/10' : 'bg-white border border-black/5'} ${hover ? 'shadow-card' : ''} ${className}`}
      whileHover={hover ? { y: -4, boxShadow: '0 8px 50px rgba(0,0,0,0.15)' } : undefined}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  );
}
