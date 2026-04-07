interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  animated?: boolean;
}

export function Logo({ className = "", size = "md", animated = true }: LogoProps) {
  const sizes = {
    sm: {
      container: "w-10 h-10",
    },
    md: {
      container: "w-12 h-12",
    },
    lg: {
      container: "w-16 h-16",
    },
  };

  return (
    <div className={`relative ${sizes[size].container} ${className} ${animated ? 'hover:scale-110 transition-transform duration-300 cursor-pointer' : ''}`}>
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-lg">
        {/* Gradient Definitions */}
        <defs>
          <linearGradient id="primaryGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3B82F6">
              {animated && <animate attributeName="stopColor" values="#3B82F6; #6366F1; #3B82F6" dur="4s" repeatCount="indefinite" />}
            </stop>
            <stop offset="50%" stopColor="#6366F1">
              {animated && <animate attributeName="stopColor" values="#6366F1; #8B5CF6; #6366F1" dur="4s" repeatCount="indefinite" />}
            </stop>
            <stop offset="100%" stopColor="#8B5CF6">
              {animated && <animate attributeName="stopColor" values="#8B5CF6; #3B82F6; #8B5CF6" dur="4s" repeatCount="indefinite" />}
            </stop>
          </linearGradient>
          
          <linearGradient id="secondaryGradient" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#3B82F6" />
          </linearGradient>

          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>

          <linearGradient id="glassGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="white" stopOpacity="0.3" />
            <stop offset="100%" stopColor="white" stopOpacity="0.05" />
          </linearGradient>
        </defs>
        
        {/* Outer Circle Background with Gradient */}
        <circle 
          cx="60" 
          cy="60" 
          r="56" 
          fill="url(#primaryGradient)"
          opacity="0.15"
        />
        
        {/* Main Circle Border */}
        <circle 
          cx="60" 
          cy="60" 
          r="54" 
          fill="none"
          stroke="url(#primaryGradient)"
          strokeWidth="3"
          opacity="0.4"
        />

        {/* Car Body - Modern SUV/Hatchback Shape */}
        <g filter="url(#glow)">
          {/* Car main body */}
          <path
            d="M 30 65 L 35 50 L 45 45 L 75 45 L 85 50 L 90 65 L 90 75 L 85 80 L 35 80 L 30 75 Z"
            fill="url(#primaryGradient)"
          />
          
          {/* Car roof/cabin */}
          <path
            d="M 42 50 L 48 46 L 72 46 L 78 50 L 76 60 L 44 60 Z"
            fill="url(#glassGradient)"
            opacity="0.5"
          />
          
          {/* Window highlights */}
          <path
            d="M 46 48 L 50 46.5 L 70 46.5 L 74 48 L 73 56 L 47 56 Z"
            fill="white"
            opacity="0.2"
          />
        </g>

        {/* Wheels with depth */}
        <g>
          {/* Front wheel shadow */}
          <circle cx="42" cy="81" r="9" fill="#1e293b" opacity="0.3" />
          <circle cx="42" cy="80" r="9" fill="#1e293b" />
          <circle cx="42" cy="80" r="6" fill="url(#secondaryGradient)" />
          <circle cx="42" cy="80" r="3" fill="white" opacity="0.6" />
          
          {/* Back wheel shadow */}
          <circle cx="78" cy="81" r="9" fill="#1e293b" opacity="0.3" />
          <circle cx="78" cy="80" r="9" fill="#1e293b" />
          <circle cx="78" cy="80" r="6" fill="url(#secondaryGradient)" />
          <circle cx="78" cy="80" r="3" fill="white" opacity="0.6" />
        </g>

        {/* Recycling Circle Arrows - Premium Design */}
        <g opacity="0.9">
          {/* Top circular arrow */}
          <path
            d="M 60 20 Q 75 22 85 30"
            stroke="url(#primaryGradient)"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
          <polygon
            points="87,28 85,33 82,29"
            fill="url(#primaryGradient)"
          />

          {/* Bottom left circular arrow */}
          <path
            d="M 35 90 Q 25 80 25 65"
            stroke="url(#primaryGradient)"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
          <polygon
            points="23,67 28,65 26,70"
            fill="url(#primaryGradient)"
          />

          {/* Bottom right circular arrow */}
          <path
            d="M 85 90 Q 95 80 95 65"
            stroke="url(#primaryGradient)"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
          <polygon
            points="97,67 92,65 94,70"
            fill="url(#primaryGradient)"
          />
        </g>

        {/* Center accent dot */}
        <circle 
          cx="60" 
          cy="60" 
          r="2" 
          fill="white"
          opacity="0.5"
        />

        {/* Shine effect on top */}
        <ellipse
          cx="60"
          cy="25"
          rx="20"
          ry="8"
          fill="white"
          opacity="0.15"
        />
      </svg>
    </div>
  );
}