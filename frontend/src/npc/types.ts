import type { StoryNode } from "../components/story/StoryNavigator";

// Core NPC interfaces
export interface NPCStats {
  hp: number;
  mp: number;
  str: number;
  int: number;
  agi: number;
  luck: number;
  charm: number;
}

export interface DialogueCondition {
  minCharm?: number;
  minStr?: number;
  minInt?: number;
  minRelationship?: number;
  hasItem?: string;
  hasQuest?: string;
  questComplete?: string;
  flag?: string;
}

export interface DialogueEffect {
  relationship?: number;
  giveItem?: string;
  takeItem?: string;
  giveGold?: number;
  takeGold?: number;
  startQuest?: string;
  completeQuest?: string;
  setFlag?: string;
  clearFlag?: string;
}

export interface DialogueChoice {
  text: string;
  nextNodeId?: string;
  conditions?: DialogueCondition;
  effects?: DialogueEffect;
  hidden?: boolean; // Choice only appears if conditions met
}

export interface DialogueNode {
  id: string;
  text: string;
  choices?: DialogueChoice[];
  effects?: DialogueEffect; // Effects that happen when node is shown
  autoNext?: string; // Automatically go to next node after displaying
  isEnd?: boolean; // Marks end of conversation
}

export interface DialogueTree {
  [nodeId: string]: DialogueNode;
}

export interface NPCRelationship {
  level: number; // -100 to 100
  flags: Set<string>; // Conversation flags/memories
  questsGiven: string[];
  questsCompleted: string[];
  lastInteraction?: Date;
  totalInteractions: number;
}

export interface NPC {
  // Basic identification
  id: string;
  name: string;
  title?: string;
  race: string;
  role: string;
  description: string;
  
  // Location
  locationId: string;
  shardId: string;
  wandering?: boolean; // Can appear in multiple locations
  
  // Interaction types
  questGiver: boolean;
  merchant?: boolean;
  trainer?: boolean;
  informant?: boolean;
  
  // Dialogue
  dialogueTree: DialogueTree | (() => DialogueTree); // Can be dynamic
  greetingText: string;
  farewellText?: string;
  
  // Relationships
  initialRelationship?: number; // Starting relationship value
  faction?: string;
  
  // Stats (for combat/special NPCs)
  stats?: NPCStats;
  level?: number;
  
  // Special flags
  isDeity?: boolean;
  isUnique: boolean; // Only one exists
  canDie?: boolean;
  respawns?: boolean;
  
  // Trading
  inventory?: NPCInventoryItem[];
  goldAmount?: number;
  buysPrices?: Record<string, number>; // Item ID to price
  sellsPrices?: Record<string, number>;
  
  // Training
  teachesSkills?: string[];
  trainingCost?: number;
  
  // Visual/Audio
  portrait?: string;
  voiceStyle?: string;
}

export interface NPCInventoryItem {
  itemId: string;
  quantity: number;
  infinite?: boolean;
}

export interface NPCEncounter {
  npcId: string;
  chance: number; // 0-100 probability
  conditions?: {
    minLevel?: number;
    timeOfDay?: string;
    weather?: string;
    questActive?: string;
  };
  introText?: string;
}

// Helper type for NPC state management
export interface NPCState {
  npcId: string;
  relationship: NPCRelationship;
  currentLocation?: string;
  isDead?: boolean;
  lastDialogueNode?: string;
  customFlags: Map<string, any>;
}

// Types for deity NPCs
export interface DeityNPC extends NPC {
  isDeity: true;
  domain: string[];
  alignment: string;
  worshippers: string[];
  holyPlaces: string[];
  miracles?: string[];
  demands?: string[];
  avatar?: string;
}

// Helper functions type definitions
export type NPCFilter = (npc: NPC) => boolean;
export type DialogueConditionChecker = (condition: DialogueCondition) => boolean;
export type DialogueEffectApplier = (effect: DialogueEffect) => void;