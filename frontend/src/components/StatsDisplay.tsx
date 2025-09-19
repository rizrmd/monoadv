import React from 'react';
import { useSnapshot } from 'valtio';
import { player } from '../store/player';
import { cn } from '../utils/cn';

interface StatLineProps {
  label: string;
  base: number;
  bonus: number;
  color?: string;
}

function StatLine({ label, base, bonus, color = "text-gray-300" }: StatLineProps) {
  const total = base + bonus;
  
  return (
    <div className="flex justify-between items-center">
      <span className={cn("font-medium", color)}>{label}:</span>
      <span className="flex items-center gap-2">
        <span className={color}>{total}</span>
        {bonus > 0 && (
          <span className="text-green-400 text-sm">
            ({base} <span className="text-green-500">+{bonus}</span>)
          </span>
        )}
        {bonus < 0 && (
          <span className="text-red-400 text-sm">
            ({base} <span className="text-red-500">{bonus}</span>)
          </span>
        )}
      </span>
    </div>
  );
}

export function StatsDisplay() {
  const snap = useSnapshot(player);
  
  // Calculate equipment bonuses
  const equipmentBonuses = {
    str: 0,
    agi: 0,
    int: 0,
    vit: 0,
    luck: 0,
    charm: 0
  };
  
  // Add bonuses from equipped items
  Object.values(snap.equippedItems).forEach(item => {
    if (item?.effects) {
      Object.entries(item.effects).forEach(([stat, value]) => {
        if (stat in equipmentBonuses) {
          equipmentBonuses[stat as keyof typeof equipmentBonuses] += value;
        }
      });
    }
  });
  
  // Calculate HP/MP bonuses from VIT
  const hpBonus = equipmentBonuses.vit * 5;
  const maxHp = 100 + hpBonus;
  const maxMp = 50; // Could add INT bonus to MP if desired
  
  return (
    <div className="bg-gray-800/50 rounded-lg p-4 space-y-3">
      <h3 className="text-lg font-bold text-yellow-400 border-b border-gray-700 pb-2">
        Character Stats
      </h3>
      
      {/* Vital Stats */}
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <span className="font-medium text-red-400">HP:</span>
          <span className="flex items-center gap-2">
            <span className="text-red-400">{snap.bar.hp}/{maxHp}</span>
            {hpBonus > 0 && (
              <span className="text-green-400 text-sm">
                (+{hpBonus} from VIT)
              </span>
            )}
          </span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="font-medium text-blue-400">MP:</span>
          <span className="text-blue-400">{snap.bar.mp}/{maxMp}</span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="font-medium text-yellow-400">Gold:</span>
          <span className="text-yellow-400">{snap.gold}</span>
        </div>
      </div>
      
      <div className="border-t border-gray-700 pt-2"></div>
      
      {/* Combat Stats */}
      <div className="space-y-2">
        <StatLine 
          label="STR" 
          base={snap.stats.str} 
          bonus={equipmentBonuses.str}
          color="text-red-300"
        />
        <StatLine 
          label="AGI" 
          base={snap.stats.agi} 
          bonus={equipmentBonuses.agi}
          color="text-green-300"
        />
        <StatLine 
          label="INT" 
          base={snap.stats.int} 
          bonus={equipmentBonuses.int}
          color="text-blue-300"
        />
        <StatLine 
          label="VIT" 
          base={snap.stats.vit} 
          bonus={equipmentBonuses.vit}
          color="text-orange-300"
        />
        <StatLine 
          label="LUCK" 
          base={snap.stats.luck} 
          bonus={equipmentBonuses.luck}
          color="text-purple-300"
        />
        <StatLine 
          label="CHARM" 
          base={snap.stats.charm} 
          bonus={equipmentBonuses.charm}
          color="text-pink-300"
        />
      </div>
      
      {/* Equipment Display */}
      {(snap.equippedItems.weapon || snap.equippedItems.armor || snap.equippedItems.accessory) && (
        <>
          <div className="border-t border-gray-700 pt-2"></div>
          <div className="space-y-1">
            <h4 className="text-sm font-medium text-gray-400">Equipped:</h4>
            {snap.equippedItems.weapon && (
              <div className="text-xs text-gray-300 ml-2">
                ⚔️ {snap.equippedItems.weapon.name}
              </div>
            )}
            {snap.equippedItems.armor && (
              <div className="text-xs text-gray-300 ml-2">
                🛡️ {snap.equippedItems.armor.name}
              </div>
            )}
            {snap.equippedItems.accessory && (
              <div className="text-xs text-gray-300 ml-2">
                💍 {snap.equippedItems.accessory.name}
              </div>
            )}
            {snap.equippedItems.blessing && (
              <div className="text-xs text-gray-300 ml-2">
                ✨ {snap.equippedItems.blessing.name}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}