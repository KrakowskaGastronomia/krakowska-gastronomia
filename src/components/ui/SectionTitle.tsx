import { motion } from 'framer-motion';

interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  light?: boolean;
}

export default function SectionTitle({ eyebrow, title, subtitle, align = 'left', light = false }: SectionTitleProps) {
  return (
    <div className={`mb-10 ${align === 'center' ? 'text-center' : ''}`}>
      {eyebrow && (
        <p className={`text-[0.65rem] tracking-[0.15em] uppercase font-medium mb-3 ${light ? 'text-[#C9A96E]' : 'text-[#8C8378]'}`}>
          {eyebrow}
        </p>
      )}
      <motion.h2
        className={`font-cormorant font-light leading-none ${light ? 'text-[#F5F0E8]' : 'text-[#0D0D0D]'}`}
        style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        {title}
      </motion.h2>
      {subtitle && (
        <p className={`text-sm font-light mt-3 max-w-xl ${light ? 'text-[#F5F0E8]/60' : 'text-[#8C8378]'} ${align === 'center' ? 'mx-auto' : ''}`}>
          {subtitle}
        </p>
      )}
      <motion.div
        className="h-px bg-[#C9A96E] mt-6"
        style={{ maxWidth: '4rem', transformOrigin: 'left' }}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.3 }}
      />
    </div>
  );
}
