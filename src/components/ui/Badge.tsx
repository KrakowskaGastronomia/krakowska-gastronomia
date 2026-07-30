import type { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'new' | 'premium' | 'category' | 'district';
  className?: string;
}

const variantClasses = {
  new: 'bg-[#6B1E2E] text-[#F5F0E8]',
  premium: 'border border-[#C9A96E] text-[#C9A96E]',
  category: 'border border-[#8C8378]/30 text-[#8C8378]',
  district: 'bg-white/10 text-[#F5F0E8] border border-white/20',
};

export default function Badge({ children, variant = 'category', className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-1 text-[0.6rem] tracking-[0.15em] uppercase font-medium ${variantClasses[variant]} ${className}`}
    >
      {variant === 'premium' && (
        <svg width="8" height="8" viewBox="0 0 10 10" fill="#C9A96E">
          <path d="M5 0L6.18 3.18L9.51 3.18L6.82 5.14L7.94 8.09L5 6.09L2.06 8.09L3.18 5.14L0.49 3.18L3.82 3.18L5 0Z" />
        </svg>
      )}
      {children}
    </span>
  );
}
