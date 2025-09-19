import React from "react";
import { useSnapshot } from "valtio";
import { player } from "../store/player";
import { cn } from "../utils/cn";
import { StatPopover } from "./StatPopover";

export const StatsInfo: React.FC<{ className: string }> = ({ className }) => {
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
  
  const StatDisplay = ({ label, base, bonus, color }: { label: string, base: number, bonus: number, color: string }) => {
    const total = base + bonus;
    return (
      <>
        <StatPopover stat={label.toLowerCase()}>
          <span className={color}>{label}</span>
        </StatPopover>
        <span className="text-white">
          {total}
          {bonus > 0 && <span className="text-green-400 text-[10px]"> +{bonus}</span>}
          {bonus < 0 && <span className="text-red-400 text-[10px]"> {bonus}</span>}
        </span>
      </>
    );
  };

  return (
    <div className={cn("space-y-2 ", className)}>
      <div className="grid grid-cols-4 gap-x-4 gap-y-1">
        <StatDisplay label="INT" base={snap.stats.int} bonus={equipmentBonuses.int} color="text-blue-400" />
        <StatDisplay label="AGI" base={snap.stats.agi} bonus={equipmentBonuses.agi} color="text-green-400" />
        <StatDisplay label="STR" base={snap.stats.str} bonus={equipmentBonuses.str} color="text-orange-400" />
        <StatDisplay label="LUCK" base={snap.stats.luck} bonus={equipmentBonuses.luck} color="text-yellow-400" />
        <StatDisplay label="CHARM" base={snap.stats.charm} bonus={equipmentBonuses.charm} color="text-pink-400" />
        <StatDisplay label="VIT" base={snap.stats.vit} bonus={equipmentBonuses.vit} color="text-red-400" />
      </div>
    </div>
  );
};
