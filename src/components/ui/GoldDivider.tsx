import { motion } from 'framer-motion';

interface GoldDividerProps {
  className?: string;
  full?: boolean;
  center?: boolean;
}

export default function GoldDivider({ className = '', full = false, center = false }: GoldDividerProps) {
  return (
    <motion.div
      className={`h-px bg-[#C9A96E] ${full ? 'w-full' : ''} ${className}`}
      style={{
        maxWidth: full ? '100%' : '4rem',
        transformOrigin: center ? 'center' : 'left',
      }}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    />
  );
}
