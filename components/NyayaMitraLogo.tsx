import React from 'react';

interface NyayaMitraLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  showText?: boolean;
}

export default function NyayaMitraLogo({ 
  size = 'md', 
  className = '',
  showText = true 
}: NyayaMitraLogoProps) {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12'
  };

  const textSizes = {
    sm: 'text-sm',
    md: 'text-lg',
    lg: 'text-xl'
  };

  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      {/* Logo Symbol */}
      <div className={`${sizeClasses[size]} relative`}>
        <svg
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          {/* Scales of Justice with Circuit Elements */}
          <g>
            {/* Central Pillar */}
            <rect x="23" y="8" width="2" height="32" fill="#1e3a8a" rx="1"/>
            
            {/* Horizontal Beam */}
            <rect x="8" y="16" width="32" height="2" fill="#1e3a8a" rx="1"/>
            
            {/* Left Scale Pan */}
            <ellipse cx="12" cy="24" rx="6" ry="2" fill="#1e3a8a"/>
            <ellipse cx="12" cy="26" rx="4" ry="1" fill="#1e3a8a"/>
            
            {/* Right Scale Pan */}
            <ellipse cx="36" cy="24" rx="6" ry="2" fill="#1e3a8a"/>
            <ellipse cx="36" cy="26" rx="4" ry="1" fill="#1e3a8a"/>
            
            {/* Circuit Lines */}
            <path d="M8 16 L4 16" stroke="#3b82f6" strokeWidth="1" strokeDasharray="2 2"/>
            <path d="M40 16 L44 16" stroke="#3b82f6" strokeWidth="1" strokeDasharray="2 2"/>
            <path d="M12 24 L8 24" stroke="#3b82f6" strokeWidth="1" strokeDasharray="2 2"/>
            <path d="M36 24 L40 24" stroke="#3b82f6" strokeWidth="1" strokeDasharray="2 2"/>
            
            {/* Circuit Nodes */}
            <circle cx="4" cy="16" r="1" fill="#3b82f6"/>
            <circle cx="44" cy="16" r="1" fill="#3b82f6"/>
            <circle cx="8" cy="24" r="1" fill="#3b82f6"/>
            <circle cx="40" cy="24" r="1" fill="#3b82f6"/>
            <circle cx="24" cy="8" r="1" fill="#3b82f6"/>
            <circle cx="24" cy="40" r="1" fill="#3b82f6"/>
            
            {/* Additional Circuit Elements */}
            <path d="M24 8 L20 4" stroke="#3b82f6" strokeWidth="1" strokeDasharray="2 2"/>
            <path d="M24 8 L28 4" stroke="#3b82f6" strokeWidth="1" strokeDasharray="2 2"/>
            <path d="M24 40 L20 44" stroke="#3b82f6" strokeWidth="1" strokeDasharray="2 2"/>
            <path d="M24 40 L28 44" stroke="#3b82f6" strokeWidth="1" strokeDasharray="2 2"/>
            
            <circle cx="20" cy="4" r="0.5" fill="#3b82f6"/>
            <circle cx="28" cy="4" r="0.5" fill="#3b82f6"/>
            <circle cx="20" cy="44" r="0.5" fill="#3b82f6"/>
            <circle cx="28" cy="44" r="0.5" fill="#3b82f6"/>
          </g>
        </svg>
      </div>
      
      {/* Logo Text */}
      {showText && (
        <div className={`font-bold ${textSizes[size]}`}>
          <span className="text-blue-800">Nyaya</span>
          <span className="text-blue-500">Mitra</span>
        </div>
      )}
    </div>
  );
}


