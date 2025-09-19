export interface BattleStats {
  hp: number;
  maxHp: number;
  mp: number;
  maxMp: number;
  str: number;
  agi: number;
  int: number;
  vit: number;
  luck: number;
  charm: number;
}

export interface Combatant {
  id: string;
  name: string;
  stats: BattleStats;
  buffs: Buff[];
  debuffs: Debuff[];
  equipment?: Equipment[];
  skills?: Skill[];
  ai?: AIBehavior;
}

export interface Buff {
  id: string;
  name: string;
  duration: number;
  effect: StatusEffect;
  stackable: boolean;
  maxStacks?: number;
  currentStacks?: number;
}

export interface Debuff extends Buff {}

export interface StatusEffect {
  type: 'stat_modifier' | 'dot' | 'hot' | 'shield' | 'special';
  statModifiers?: Partial<BattleStats>;
  damagePerTurn?: number;
  healPerTurn?: number;
  shieldAmount?: number;
  specialEffect?: (combatant: Combatant, battle: BattleState) => void;
}

export interface Equipment {
  id: string;
  name: string;
  slot: 'weapon' | 'armor' | 'accessory';
  statBonus: Partial<BattleStats>;
  specialEffects?: StatusEffect[];
}

export interface Skill {
  id: string;
  name: string;
  description: string;
  cost: { mp?: number; hp?: number; };
  cooldown?: number;
  currentCooldown?: number;
  targetType: 'self' | 'single_enemy' | 'all_enemies' | 'single_ally' | 'all_allies';
  effect: SkillEffect;
}

export interface SkillEffect {
  damage?: DamageCalculation;
  heal?: HealCalculation;
  buffs?: Buff[];
  debuffs?: Debuff[];
  special?: (user: Combatant, targets: Combatant[], battle: BattleState) => void;
}

export interface DamageCalculation {
  baseDamage: number;
  scaling: {
    str?: number;
    int?: number;
    agi?: number;
  };
  damageType: 'physical' | 'magical' | 'true';
  variance: number;
}

export interface HealCalculation {
  baseHeal: number;
  scaling: {
    int?: number;
    vit?: number;
  };
  variance: number;
}

export interface AIBehavior {
  type: 'aggressive' | 'defensive' | 'balanced' | 'custom';
  priorityTargeting?: 'lowest_hp' | 'highest_hp' | 'random' | 'highest_threat';
  skillPriority?: string[];
  customLogic?: (self: Combatant, battle: BattleState) => BattleAction;
}

export interface BattleAction {
  type: 'attack' | 'skill' | 'defend' | 'item' | 'flee';
  actorId: string;
  targetIds: string[];
  skillId?: string;
  itemId?: string;
}

export interface BattleState {
  id: string;
  turn: number;
  phase: 'start' | 'player_turn' | 'enemy_turn' | 'end';
  allies: Combatant[];
  enemies: Combatant[];
  turnOrder: string[];
  currentTurnIndex: number;
  battleLog: BattleLogEntry[];
  rewards?: BattleRewards;
  status: 'ongoing' | 'victory' | 'defeat' | 'escaped';
}

export interface BattleLogEntry {
  turn: number;
  message: string;
  type: 'damage' | 'heal' | 'buff' | 'debuff' | 'system' | 'dialogue';
  actorId?: string;
  targetIds?: string[];
  value?: number;
}

export interface BattleRewards {
  gold: number;
  exp: number;
  items?: string[];
  special?: () => void;
}

export interface BattleConfig {
  allowFlee: boolean;
  allowItems: boolean;
  maxTurns?: number;
  victoryCondition?: (state: BattleState) => boolean;
  defeatCondition?: (state: BattleState) => boolean;
  onBattleStart?: (state: BattleState) => void;
  onBattleEnd?: (state: BattleState) => void;
  onTurnStart?: (state: BattleState) => void;
  onTurnEnd?: (state: BattleState) => void;
}

export type BattleEventType = 
  | 'battle_start'
  | 'battle_end'
  | 'turn_start'
  | 'turn_end'
  | 'action_performed'
  | 'damage_dealt'
  | 'heal_applied'
  | 'buff_applied'
  | 'debuff_applied'
  | 'combatant_defeated';

export interface BattleEvent {
  type: BattleEventType;
  timestamp: number;
  data: any;
}