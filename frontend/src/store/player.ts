import { proxy } from "valtio";

export interface InventoryItem {
  id: string;
  name: string;
  description: string;
  quantity: number;
  type: "weapon" | "armor" | "consumable" | "quest" | "blessing" | "misc";
  rarity: "common" | "uncommon" | "rare" | "epic" | "legendary" | "divine";
  effects?: Record<string, number>; // stat modifiers
  usable?: boolean;
  questItem?: boolean;
  deityBlessed?: string; // deity ID if blessed
  temporaryEffects?: {
    duration?: number; // in minutes
    battles?: number; // number of battles
    type: 'timed' | 'battle_limited' | 'permanent';
  };
}

// Temporary stat enhancement tracking
export interface TemporaryEnhancement {
  id: string;
  itemSource: string;
  effects: Record<string, number>;
  startTime: number; // timestamp
  duration?: number; // in minutes
  battlesRemaining?: number;
  type: 'timed' | 'battle_limited';
}

// Stat enhancement limits per rarity level
export const STAT_ENHANCEMENT_LIMITS: Record<string, Record<string, number>> = {
  common: {
    str: 4,
    agi: 4,
    int: 4,
    vit: 4,
    luck: 3,
    charm: 3
  },
  uncommon: {
    str: 6,
    agi: 6,
    int: 6,
    vit: 6,
    luck: 4,
    charm: 4
  },
  rare: {
    str: 8,
    agi: 8,
    int: 8,
    vit: 8,
    luck: 6,
    charm: 6
  },
  epic: {
    str: 12,
    agi: 12,
    int: 12,
    vit: 12,
    luck: 8,
    charm: 8
  },
  legendary: {
    str: 16,
    agi: 16,
    int: 16,
    vit: 16,
    luck: 12,
    charm: 12
  },
  divine: {
    str: 20,
    agi: 20,
    int: 20,
    vit: 20,
    luck: 15,
    charm: 15
  }
};

// Function to validate and cap stat enhancements based on rarity
export function validateStatEnhancements(item: InventoryItem): InventoryItem {
  if (!item.effects) return item;
  
  const limits = STAT_ENHANCEMENT_LIMITS[item.rarity];
  if (!limits) return item;
  
  const cappedEffects: Record<string, number> = {};
  
  Object.entries(item.effects).forEach(([stat, value]) => {
    if (limits[stat] !== undefined) {
      // Cap the stat enhancement to the limit
      cappedEffects[stat] = Math.min(Math.max(value, -limits[stat]), limits[stat]);
    } else {
      // Non-stat effects (like hp, mp, gold) are not limited
      cappedEffects[stat] = value;
    }
  });
  
  return {
    ...item,
    effects: cappedEffects
  };
}

// Temporary enhancement management functions
export function addTemporaryEnhancement(item: InventoryItem): void {
  if (!item.effects || !item.temporaryEffects || item.temporaryEffects.type === 'permanent') return;
  
  const enhancement: TemporaryEnhancement = {
    id: `${item.id}_${Date.now()}`,
    itemSource: item.name,
    effects: { ...item.effects },
    startTime: Date.now(),
    type: item.temporaryEffects.type
  };
  
  if (item.temporaryEffects.type === 'timed' && item.temporaryEffects.duration) {
    enhancement.duration = item.temporaryEffects.duration;
  } else if (item.temporaryEffects.type === 'battle_limited' && item.temporaryEffects.battles) {
    enhancement.battlesRemaining = item.temporaryEffects.battles;
  }
  
  player.temporaryEnhancements.push(enhancement);
}

export function removeExpiredEnhancements(): void {
  const now = Date.now();
  
  player.temporaryEnhancements = player.temporaryEnhancements.filter(enhancement => {
    if (enhancement.type === 'timed' && enhancement.duration) {
      const elapsed = (now - enhancement.startTime) / (1000 * 60); // minutes
      return elapsed < enhancement.duration;
    } else if (enhancement.type === 'battle_limited') {
      return (enhancement.battlesRemaining ?? 0) > 0;
    }
    return true;
  });
}

export function decrementBattleEnhancements(): void {
  player.temporaryEnhancements.forEach(enhancement => {
    if (enhancement.type === 'battle_limited' && enhancement.battlesRemaining) {
      enhancement.battlesRemaining--;
    }
  });
  
  player.battlesCompleted++;
  removeExpiredEnhancements();
}

export function getEffectiveStats(): typeof player.stats {
  const baseStats = { ...player.stats };
  
  // Remove expired enhancements first
  removeExpiredEnhancements();
  
  // Apply temporary enhancements
  player.temporaryEnhancements.forEach(enhancement => {
    Object.entries(enhancement.effects).forEach(([stat, value]) => {
      if (stat in baseStats) {
        (baseStats as any)[stat] += value;
      }
    });
  });
  
  return baseStats;
}

export const player = proxy({
  gender: "",
  race: "",
  location: "",
  equipment: [] as string[],
  introComplete: false,
  bar: {
    hp: 0,
    mp: 0,
  },
  stats: {
    int: 0,
    agi: 0,
    str: 0,
    luck: 0,
    charm: 0,
    vit: 0,
  },
  // Inventory system
  inventory: [] as InventoryItem[],
  maxInventorySlots: 20,
  equippedItems: {
    weapon: null as InventoryItem | null,
    armor: null as InventoryItem | null,
    accessory: null as InventoryItem | null,
    blessing: null as InventoryItem | null,
  },
  // NPC relationships and quest tracking
  npcRelationships: {} as Record<string, number>, // NPC ID to relationship level (-100 to 100)
  activeQuests: [] as string[],
  completedQuests: [] as string[],
  gold: 0,
  // Temporary stat enhancements
  temporaryEnhancements: [] as TemporaryEnhancement[],
  battlesCompleted: 0, // Track battles for battle-limited enhancements
  // Mythology tracking
  deityFavor: {} as Record<string, number>, // deity ID to favor level
  mythsDiscovered: [] as string[],
  propheciesWitnessed: [] as string[],
});
