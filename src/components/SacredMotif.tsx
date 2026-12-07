interface SacredMotifProps {
  className?: string;
}

export function SacredMotif({className = 'w-28 h-28'}: SacredMotifProps) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="100" cy="100" r="90" stroke="currentColor" strokeWidth="1" opacity="0.35" />
      <circle cx="100" cy="100" r="78" stroke="currentColor" strokeWidth="1.2" opacity="0.55" />
      <polygon
        points="100,26 164,136 36,136"
        stroke="currentColor"
        strokeWidth="1.4"
        opacity="0.85"
      />
      <polygon
        points="100,174 36,64 164,64"
        stroke="currentColor"
        strokeWidth="1.4"
        opacity="0.85"
      />
      <circle cx="100" cy="100" r="42" stroke="currentColor" strokeWidth="1" opacity="0.5" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
        <path
          key={angle}
          d="M100 58 C108 72, 108 86, 100 94 C92 86, 92 72, 100 58 Z"
          stroke="currentColor"
          strokeWidth="1.1"
          opacity="0.65"
          transform={`rotate(${angle} 100 100)`}
        />
      ))}
      <circle cx="100" cy="100" r="5" fill="currentColor" opacity="0.9" />
    </svg>
  );
}

export function OrnamentalDivider({className = ''}: {className?: string}) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <span className="h-px w-14 bg-current opacity-30" />
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current opacity-75">
        <path d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z" />
      </svg>
      <span className="h-px w-14 bg-current opacity-30" />
    </div>
  );
}
