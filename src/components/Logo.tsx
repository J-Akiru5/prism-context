export const Logo = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 100" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="syn-top" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#00d2ff" />
        <stop offset="100%" stopColor="#3a7bd5" />
      </linearGradient>
      <linearGradient id="syn-bot" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#3a7bd5" />
        <stop offset="100%" stopColor="#7a00ff" />
      </linearGradient>
      <filter id="syn-glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="2" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>
    <path d="M45 15 L95 15 L78 30 L20 75 Z" fill="url(#syn-top)" filter="url(#syn-glow)"/>
    <path d="M15 90 L65 90 L85 70 L25 25 Z" fill="url(#syn-bot)" filter="url(#syn-glow)"/>
  </svg>
);
