import React, { useEffect, useState } from 'react';
import { cn } from '../../utils/cn';

interface BattleEffectsProps {
  effects: string[];
  onEffectComplete?: (effect: string) => void;
}

export function BattleEffects({ effects, onEffectComplete }: BattleEffectsProps) {
  const [activeEffects, setActiveEffects] = useState<string[]>([]);
  
  useEffect(() => {
    if (effects.length > 0) {
      setActiveEffects(effects);
      
      // Clear effects after animation
      const timeout = setTimeout(() => {
        setActiveEffects([]);
        effects.forEach(effect => onEffectComplete?.(effect));
      }, 1000);
      
      return () => clearTimeout(timeout);
    }
  }, [effects]);
  
  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {activeEffects.includes('damage_flash') && (
        <div className="absolute inset-0 bg-red-500/20 animate-pulse" />
      )}
      
      {activeEffects.includes('heal_sparkle') && (
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="text-green-400 text-4xl animate-bounce">✨</div>
          </div>
        </div>
      )}
      
      {activeEffects.includes('magic_burst') && (
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-purple-500/10 animate-pulse" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="w-32 h-32 rounded-full bg-purple-500/30 animate-ping" />
          </div>
        </div>
      )}
      
      {activeEffects.includes('shield_up') && (
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="w-24 h-24 border-4 border-blue-400 rounded-full animate-pulse" />
          </div>
        </div>
      )}
      
      {activeEffects.includes('victory_fanfare') && (
        <div className="absolute inset-0 bg-gradient-to-t from-yellow-500/10 to-transparent animate-pulse">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 text-yellow-400 text-6xl animate-bounce">
            ⭐
          </div>
        </div>
      )}
      
      {activeEffects.includes('defeat_fade') && (
        <div className="absolute inset-0 bg-black/50 animate-pulse" />
      )}
      
      {activeEffects.includes('escape_dust') && (
        <div className="absolute inset-0">
          <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-yellow-900/20 to-transparent animate-pulse" />
        </div>
      )}
    </div>
  );
}

interface DamageNumberProps {
  value: number;
  type: 'damage' | 'heal' | 'miss';
  x?: number;
  y?: number;
}

export function DamageNumber({ value, type, x = 50, y = 50 }: DamageNumberProps) {
  const [visible, setVisible] = useState(true);
  
  useEffect(() => {
    const timeout = setTimeout(() => setVisible(false), 1500);
    return () => clearTimeout(timeout);
  }, []);
  
  if (!visible) return null;
  
  const colorClass = type === 'damage' ? 'text-red-500' : 
                     type === 'heal' ? 'text-green-500' : 
                     'text-gray-400';
  
  const text = type === 'miss' ? 'MISS' : 
               type === 'heal' ? `+${value}` : 
               `-${value}`;
  
  return (
    <div
      className={cn(
        'absolute font-bold text-2xl animate-float-up pointer-events-none',
        colorClass
      )}
      style={{ left: `${x}%`, top: `${y}%` }}
    >
      {text}
    </div>
  );
}