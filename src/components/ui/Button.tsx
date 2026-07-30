import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'outline' | 'ghost' | 'gold';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
}

const variantClasses = {
  primary: 'bg-[#0D0D0D] text-[#F5F0E8] hover:bg-[#C9A96E] hover:text-[#0D0D0D]',
  outline: 'border border-[#0D0D0D] text-[#0D0D0D] hover:bg-[#0D0D0D] hover:text-[#F5F0E8]',
  ghost: 'text-[#0D0D0D] hover:text-[#C9A96E]',
  gold: 'bg-[#C9A96E] text-[#0D0D0D] hover:bg-[#E8C98A]',
};

const sizeClasses = {
  sm: 'px-4 py-2 text-[0.65rem] tracking-[0.15em]',
  md: 'px-6 py-3 text-[0.65rem] tracking-[0.15em]',
  lg: 'px-8 py-4 text-xs tracking-[0.15em]',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  className = '',
  type = 'button',
}: ButtonProps) {
  const classes = `inline-flex items-center justify-center gap-2 uppercase font-medium transition-all duration-300 ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  if (href) {
    return (
      <motion.a href={href} className={classes} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button type={type} onClick={onClick} className={classes} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
      {children}
    </motion.button>
  );
}
