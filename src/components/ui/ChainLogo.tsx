import React from 'react';
import { cn } from '../../utils/cn';

interface ChainLogoProps {
  chainName: string;
  size?: 'sm' | 'md' | 'lg';
  showName?: boolean;
  color?: string;
}

export function ChainLogo({ 
  chainName, 
  size = 'md', 
  showName = false,
  color 
}: ChainLogoProps) {
  const sizeClasses = {
    sm: 'w-6 h-6',
    md: 'w-10 h-10',
    lg: 'w-16 h-16'
  };

  // Simple icon placeholder based on chain name
  const getChainIcon = (name: string) => {
    const initial = name.charAt(0).toUpperCase();
    return (
      <div 
        className={cn(
          "rounded-full flex items-center justify-center text-white font-semibold",
          sizeClasses[size]
        )}
        style={{ backgroundColor: color || '#6366f1' }}
      >
        {initial}
      </div>
    );
  };

  if (showName && size === 'lg') {
    return (
      <div className="flex items-center gap-3">
        {getChainIcon(chainName)}
        <span className="text-lg font-semibold">{chainName}</span>
      </div>
    );
  }

  return getChainIcon(chainName);
}