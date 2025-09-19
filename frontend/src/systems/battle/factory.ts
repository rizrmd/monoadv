import { Combatant, BattleStats, Skill, Equipment, AIBehavior } from './types';
import { player, getEffectiveStats } from '../../store/player';

export function playerToCombatant(playerData: typeof player): Combatant {
  const equipment = getPlayerEquipment(playerData);
  
  // Get effective stats including temporary enhancements
  const effectiveStats = getEffectiveStats();
  
  // Calculate base stats with equipment bonuses
  let totalStats = {
    hp: playerData.bar.hp,
    maxHp: 100,
    mp: playerData.bar.mp,
    maxMp: 50,
    str: effectiveStats.str,
    agi: effectiveStats.agi,
    int: effectiveStats.int,
    vit: effectiveStats.vit,
    luck: effectiveStats.luck,
    charm: effectiveStats.charm
  };
  
  // Apply equipment bonuses
  equipment.forEach(item => {
    Object.entries(item.statBonus).forEach(([stat, value]) => {
      if (stat in totalStats) {
        (totalStats as any)[stat] += value;
      }
    });
  });
  
  // Apply VIT bonus to max HP (5 HP per VIT from equipment)
  if (playerData.equippedItems.armor?.effects?.vit) {
    totalStats.maxHp += playerData.equippedItems.armor.effects.vit * 5;
  }
  
  return {
    id: 'player',
    name: `${playerData.race || 'Unknown'} ${playerData.gender || 'Adventurer'}`,
    stats: totalStats,
    buffs: [],
    debuffs: [],
    skills: getPlayerSkills(playerData),
    equipment: equipment
  };
}

function getPlayerSkills(playerData: typeof player): Skill[] {
  const skills: Skill[] = [
    {
      id: 'basic_spell',
      name: 'Magic Bolt',
      description: 'A basic magical attack',
      cost: { mp: 5 },
      targetType: 'single_enemy',
      effect: {
        damage: {
          baseDamage: 10,
          scaling: { int: 3 },
          damageType: 'magical',
          variance: 0.2
        }
      }
    }
  ];
  
  // Add race-specific skills
  if (playerData.race === 'Elf') {
    skills.push({
      id: 'elven_grace',
      name: 'Elven Grace',
      description: 'Increases agility temporarily',
      cost: { mp: 10 },
      targetType: 'self',
      effect: {
        buffs: [{
          id: 'agility_boost',
          name: 'Swift',
          duration: 3,
          effect: {
            type: 'stat_modifier',
            statModifiers: { agi: 10 }
          },
          stackable: false
        }]
      }
    });
  }
  
  return skills;
}

function getPlayerEquipment(playerData: typeof player): Equipment[] {
  const equipment: Equipment[] = [];
  
  // Add equipped items from inventory
  if (playerData.equippedItems.weapon) {
    equipment.push({
      id: playerData.equippedItems.weapon.id,
      name: playerData.equippedItems.weapon.name,
      slot: 'weapon',
      statBonus: playerData.equippedItems.weapon.effects || {}
    });
  }
  
  if (playerData.equippedItems.armor) {
    equipment.push({
      id: playerData.equippedItems.armor.id,
      name: playerData.equippedItems.armor.name,
      slot: 'armor',
      statBonus: playerData.equippedItems.armor.effects || {}
    });
  }
  
  if (playerData.equippedItems.accessory) {
    equipment.push({
      id: playerData.equippedItems.accessory.id,
      name: playerData.equippedItems.accessory.name,
      slot: 'accessory',
      statBonus: playerData.equippedItems.accessory.effects || {}
    });
  }
  
  return equipment;
}

export function createCombatant(config: {
  id: string;
  name: string;
  stats: Partial<BattleStats>;
  ai?: AIBehavior;
  skills?: Skill[];
}): Combatant {
  const defaultStats: BattleStats = {
    hp: 30,
    maxHp: 30,
    mp: 10,
    maxMp: 10,
    str: 10,
    agi: 10,
    int: 10,
    vit: 10,
    luck: 5,
    charm: 5
  };
  
  return {
    id: config.id,
    name: config.name,
    stats: { ...defaultStats, ...config.stats },
    buffs: [],
    debuffs: [],
    skills: config.skills || [],
    ai: config.ai
  };
}

export function createLocationEnemy(location: string): Combatant {
  const locationEnemies: Record<string, Partial<Combatant>> = {
    cave: {
      name: 'Cave Bandit',
      stats: { hp: 40, maxHp: 40, str: 12, agi: 8 }
    },
    forest: {
      name: 'Wild Beast',
      stats: { hp: 35, maxHp: 35, str: 15, agi: 12 }
    },
    tavern: {
      name: 'Drunk Brawler',
      stats: { hp: 45, maxHp: 45, str: 10, agi: 5 }
    },
    desert: {
      name: 'Desert Raider',
      stats: { hp: 30, maxHp: 30, str: 14, agi: 15 }
    },
    ship: {
      name: 'Pirate',
      stats: { hp: 40, maxHp: 40, str: 13, agi: 10 }
    },
    mountain: {
      name: 'Mountain Bandit',
      stats: { hp: 50, maxHp: 50, str: 16, agi: 6 }
    },
    swamp: {
      name: 'Swamp Creature',
      stats: { hp: 35, maxHp: 35, str: 11, agi: 9 }
    },
    ruins: {
      name: 'Tomb Guardian',
      stats: { hp: 45, maxHp: 45, str: 14, agi: 8 }
    },
    dungeon: {
      name: 'Dungeon Dweller',
      stats: { hp: 40, maxHp: 40, str: 13, agi: 11 }
    },
    battlefield: {
      name: 'Scavenger',
      stats: { hp: 30, maxHp: 30, str: 12, agi: 14 }
    },
    library: {
      name: 'Mad Scholar',
      stats: { hp: 25, maxHp: 25, str: 8, agi: 10, int: 15 }
    },
    volcano: {
      name: 'Fire Cultist',
      stats: { hp: 35, maxHp: 35, str: 15, agi: 7 }
    }
  };
  
  const enemyConfig = locationEnemies[location] || {
    name: 'Mysterious Attacker',
    stats: { hp: 30, maxHp: 30, str: 10, agi: 10 }
  };
  
  return createCombatant({
    id: `enemy_${Date.now()}`,
    name: enemyConfig.name!,
    stats: enemyConfig.stats!,
    ai: {
      type: 'aggressive',
      priorityTargeting: 'lowest_hp'
    }
  });
}