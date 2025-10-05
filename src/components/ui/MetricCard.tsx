import React from 'react';
import { cn } from '../../utils/cn';

interface MetricCardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'compact' | 'alert';
  isLoading?: boolean;
}

export function MetricCard({ 
  children, 
  className, 
  variant = 'default',
  isLoading = false 
}: MetricCardProps) {
  const baseClasses = "glass-card transition-all duration-250";
  
  const variantClasses = {
    default: "p-lg",
    compact: "p-md",
    alert: "p-lg animate-pulse-glow border-warning"
  };

  if (isLoading) {
    return (
      <div className={cn(baseClasses, variantClasses[variant], className)}>
        <div className="loading-shimmer h-20 w-full rounded-md"></div>
      </div>
    );
  }

  return (
    <div className={cn(baseClasses, variantClasses[variant], className)}>
      {children}
    </div>
  );
}