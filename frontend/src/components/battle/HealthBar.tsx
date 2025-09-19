import React, { useEffect, useState } from 'react';
import { cn } from '../../utils/cn';

interface HealthBarProps {
  id: string;
  label?: string;
  current: number;
  max: number;
  color?: 'red' | 'green' | 'blue' | 'yellow';
  animate?: boolean;
  showNumbers?: boolean;
  className?: string;
}

export function HealthBar({
  id,
  label,
  current,
  max,
  color = 'green',
  animate = true,
  showNumbers = true,
  className
}: HealthBarProps) {
  const [displayValue, setDisplayValue] = useState(current);
  const [isAnimating, setIsAnimating] = useState(false);
  
  useEffect(() => {
    if (animate && displayValue !== current) {
      setIsAnimating(true);
      const diff = current - displayValue;
      const steps = 20;
      const increment = diff / steps;
      let step = 0;
      
      const interval = setInterval(() => {
        step++;
        if (step >= steps) {
          setDisplayValue(current);
          setIsAnimating(false);
          clearInterval(interval);
        } else {
          setDisplayValue(prev => prev + increment);
        }
      }, 30);
      
      return () => clearInterval(interval);
    } else {
      setDisplayValue(current);
    }
  }, [current, animate]);
  
  const percentage = Math.max(0, Math.min(100, (displayValue / max) * 100));
  
  const colorClasses = {
    red: 'bg-red-500',
    green: 'bg-green-500',
    blue: 'bg-blue-500',
    yellow: 'bg-yellow-500'
  };
  
  const bgColorClasses = {
    red: 'bg-red-900/30',
    green: 'bg-green-900/30',
    blue: 'bg-blue-900/30',
    yellow: 'bg-yellow-900/30'
  };
  
  return (
    <div className={cn('w-full', className)}>
      {label && (
        <div className="flex justify-between items-center mb-1">
          <span className="text-xs font-medium text-gray-300">{label}</span>
          {showNumbers && (
            <span className="text-xs text-gray-400">
              {Math.floor(displayValue)} / {max}
            </span>
          )}
        </div>
      )}
      <div className={cn(
        'relative h-4 rounded-full overflow-hidden',
        bgColorClasses[color]
      )}>
        <div
          className={cn(
            'absolute top-0 left-0 h-full transition-all duration-300',
            colorClasses[color],
            isAnimating && 'animate-pulse'
          )}
          style={{ width: `${percentage}%` }}
        />
        {percentage < 30 && (
          <div className="absolute inset-0 bg-red-500/20 animate-pulse" />
        )}
      </div>
    </div>
  );
}