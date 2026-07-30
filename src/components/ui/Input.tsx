interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  light?: boolean;
}

export default function Input({ label, error, light = false, className = '', ...props }: InputProps) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className={`text-[0.65rem] tracking-[0.15em] uppercase ${light ? 'text-[#F5F0E8]/60' : 'text-[#8C8378]'}`}>
          {label}
        </label>
      )}
      <input
        className={`
          text-sm px-4 py-3 border outline-none transition-all duration-200
          ${light
            ? 'bg-white/5 border-white/20 text-[#F5F0E8] placeholder:text-[#F5F0E8]/30 focus:border-[#C9A96E]'
            : 'bg-transparent border-[#8C8378]/30 text-[#0D0D0D] placeholder:text-[#8C8378]/50 focus:border-[#C9A96E]'
          }
          ${error ? 'border-[#6B1E2E]' : ''}
          ${className}
        `}
        {...props}
      />
      {error && <p className="text-xs text-[#6B1E2E]">{error}</p>}
    </div>
  );
}
