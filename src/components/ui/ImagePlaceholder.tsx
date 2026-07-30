interface ImagePlaceholderProps {
  alt: string;
  className?: string;
  aspectRatio?: string;
}

export default function ImagePlaceholder({ alt, className = '', aspectRatio = 'aspect-[4/3]' }: ImagePlaceholderProps) {
  return (
    <div
      className={`relative overflow-hidden ${aspectRatio} ${className}`}
      style={{
        background: `
          radial-gradient(ellipse at 50% 40%, rgba(201,169,110,0.2) 0%, transparent 60%),
          radial-gradient(ellipse at 20% 70%, rgba(201,169,110,0.08) 0%, transparent 50%),
          linear-gradient(to bottom, #1a1208 0%, #2d1f0e 40%, #0d0d0d 100%)
        `,
      }}
      role="img"
      aria-label={alt}
    >
      <p className="absolute inset-0 flex items-end p-4 font-cormorant italic text-[#F5F0E8]/25 text-sm leading-tight pointer-events-none">
        {alt}
      </p>
    </div>
  );
}
