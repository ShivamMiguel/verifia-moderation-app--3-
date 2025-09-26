interface LogoProps {
  className?: string
  size?: "sm" | "md" | "lg"
}

export function Logo({ className = "", size = "md" }: LogoProps) {
  const sizeClasses = {
    sm: "w-6 h-6",
    md: "w-8 h-8",
    lg: "w-12 h-12",
  }

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className={`${sizeClasses[size]} relative`}>
        <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          {/* Background circle with gradient */}
          <defs>
            <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8B5CF6" />
              <stop offset="50%" stopColor="#A855F7" />
              <stop offset="100%" stopColor="#C084FC" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="2" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Main circle */}
          <circle cx="16" cy="16" r="14" fill="url(#logoGradient)" filter="url(#glow)" />

          {/* Checkmark/Verification symbol */}
          <path
            d="M12 16l2.5 2.5L20 12"
            stroke="white"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />

          {/* Inner accent circle */}
          <circle cx="16" cy="16" r="10" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />

          {/* Small decorative dots */}
          <circle cx="8" cy="8" r="1" fill="rgba(255,255,255,0.6)" />
          <circle cx="24" cy="8" r="1" fill="rgba(255,255,255,0.6)" />
          <circle cx="8" cy="24" r="1" fill="rgba(255,255,255,0.6)" />
          <circle cx="24" cy="24" r="1" fill="rgba(255,255,255,0.6)" />
        </svg>
      </div>

      <span
        className={`font-bold bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent ${
          size === "sm" ? "text-lg" : size === "md" ? "text-xl" : "text-2xl"
        }`}
      >
        Verifia
      </span>
    </div>
  )
}
