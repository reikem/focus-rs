import {useState} from 'react';
import {ImageOff} from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  loading?: 'eager' | 'lazy';
  decoding?: 'async' | 'sync' | 'auto';
  draggable?: boolean;
}

export function SafeImage({
  src,
  alt,
  className = '',
  style,
  loading = 'eager',
  decoding = 'async',
  draggable = false,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#11151d] via-[#0a0a0c] to-[#08121a] text-[#9fa6b2] ${className}`}
        style={style}
        role="img"
        aria-label={alt}
      >
        <ImageOff className="mb-3 h-6 w-6 text-[#00a8e8]/70" strokeWidth={1.5} />
        <p className="max-w-xs px-4 text-center text-xs leading-relaxed text-[#9fa6b2]">
          {alt}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      style={style}
      loading={loading}
      decoding={decoding}
      draggable={draggable}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
    />
  );
}
