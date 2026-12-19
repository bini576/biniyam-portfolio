import { Shield } from 'lucide-react';
import { useState } from 'react';

interface ImageWithFallbackProps {
  src?: string;
  alt: string;
  title: string;
  className?: string;
}

export function ImageWithFallback({ src, alt, title, className = '' }: ImageWithFallbackProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-slate-50 to-blue-50/60 dark:from-slate-800 dark:via-slate-900 dark:to-blue-950/40 text-slate-500 dark:text-slate-400 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Shield className="w-8 h-8 text-slate-400 dark:text-slate-500 mb-3" strokeWidth={1.5} />
        <p className="font-display text-sm font-medium text-slate-700 dark:text-slate-200 max-w-[20ch]">
          {title}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
