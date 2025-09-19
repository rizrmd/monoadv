import { proxy } from "valtio";
import type { NPC, NPCState, NPCRelationship, NPCEncounter } from "./types";
import { DialogueSystem } from "./dialogue";
import type { StoryNode } from "../components/story/StoryNavigator";

/**
 * NPC Manager - Central system for managing all NPCs
 */
class NPCManager {
  // Store for all NPC states
  private npcStates = proxy<Map<string, NPCState>>(new Map());
  
  // Registry of all NPCs in the game
  private npcRegistry = new Map<string, NPC>();
  
  // Active dialogue system
  private dialogueSystem = new DialogueSystem();
  
  /**
   * Register an NPC in the system
   */
  registerNPC(npc: NPC): void {
    this.npcRegistry.set(npc.id, npc);
    
    // Initialize state if not exists
    if (!this.npcStates.has(npc.id)) {
      const initialState: NPCState = {
        npcId: npc.id,
        relationship: {
          level: npc.initialRelationship || 0,
          flags: new Set(),
          questsGiven: [],
          questsCompleted: [],
          totalInteractions: 0
        },
        currentLocation: npc.locationId,
        isDead: false,
        customFlags: new Map()
      };
      
      this.npcStates.set(npc.id, initialState);
    }
  }
  
  /**
   * Register multiple NPCs at once
   */
  registerNPCs(npcs: NPC[]): void {
    npcs.forEach(npc => this.registerNPC(npc));
  }
  
  /**
   * Get an NPC by ID
   */
  getNPC(npcId: string): NPC | undefined {
    return this.npcRegistry.get(npcId);
  }
  
  /**
   * Get NPC state
   */
  getNPCState(npcId: string): NPCState | undefined {
    return this.npcStates.get(npcId);
  }
  
  /**
   * Get NPC relationship
   */
  getRelationship(npcId: string): NPCRelationship | undefined {
    return this.npcStates.get(npcId)?.relationship;
  }
  
  /**
   * Update relationship level
   */
  updateRelationship(npcId: string, change: number): void {
    const state = this.npcStates.get(npcId);
    if (state) {
      state.relationship.level = Math.max(-100, Math.min(100, 
        state.relationship.level + change));
    }
  }
  
  /**
   * Get all NPCs in a location
   */
  getNPCsInLocation(locationId: string): NPC[] {
    const npcs: NPC[] = [];
    
    this.npcRegistry.forEach(npc => {
      const state = this.npcStates.get(npc.id);
      
      // Check if NPC is in this location
      if (state && !state.isDead) {
        if (state.currentLocation === locationId || 
            (npc.locationId === locationId && !state.currentLocation)) {
          npcs.push(npc);
        }
      }
    });
    
    return npcs;
  }
  
  /**
   * Get all NPCs in a shard
   */
  getNPCsInShard(shardId: string): NPC[] {
    const npcs: NPC[] = [];
    
    this.npcRegistry.forEach(npc => {
      const state = this.npcStates.get(npc.id);
      if (!state?.isDead && npc.shardId === shardId) {
        npcs.push(npc);
      }
    });
    
    return npcs;
  }
  
  /**
   * Start dialogue with an NPC
   */
  startDialogue(npcId: string): StoryNode | null {
    const npc = this.getNPC(npcId);
    const state = this.getNPCState(npcId);
    
    if (!npc || !state || state.isDead) {
      return null;
    }
    
    return this.dialogueSystem.startConversation(npc, state.relationship);
  }
  
  /**
   * Move an NPC to a new location
   */
  moveNPC(npcId: string, newLocationId: string): void {
    const state = this.npcStates.get(npcId);
    if (state) {
      state.currentLocation = newLocationId;
    }
  }
  
  /**
   * Kill an NPC
   */
  killNPC(npcId: string): void {
    const state = this.npcStates.get(npcId);
    const npc = this.getNPC(npcId);
    
    if (state && npc?.canDie) {
      state.isDead = true;
      
      // Respawn if applicable
      if (npc.respawns) {
        setTimeout(() => {
          state.isDead = false;
          state.currentLocation = npc.locationId; // Return to original location
        }, 60000); // Respawn after 1 minute (adjust as needed)
      }
    }
  }
  
  /**
   * Check if player has met an NPC
   */
  hasMetNPC(npcId: string): boolean {
    const state = this.getNPCState(npcId);
    return state ? state.relationship.totalInteractions > 0 : false;
  }
  
  /**
   * Set a custom flag on an NPC
   */
  setNPCFlag(npcId: string, flag: string, value: any = true): void {
    const state = this.npcStates.get(npcId);
    if (state) {
      state.customFlags.set(flag, value);
    }
  }
  
  /**
   * Get a custom flag from an NPC
   */
  getNPCFlag(npcId: string, flag: string): any {
    const state = this.npcStates.get(npcId);
    return state?.customFlags.get(flag);
  }
  
  /**
   * Get random encounter for a location
   */
  getRandomEncounter(locationId: string, encounters: NPCEncounter[]): NPC | null {
    const validEncounters = encounters.filter(enc => {
      const npc = this.getNPC(enc.npcId);
      const state = this.getNPCState(enc.npcId);
      
      if (!npc || !state || state.isDead) return false;
      
      // Check if NPC can be in this location
      if (!npc.wandering && npc.locationId !== locationId) return false;
      
      // Check probability
      const roll = Math.random() * 100;
      if (roll > enc.chance) return false;
      
      // Check conditions (if any)
      if (enc.conditions) {
        // TODO: Add condition checking
      }
      
      return true;
    });
    
    if (validEncounters.length === 0) return null;
    
    // Pick random valid encounter
    const selected = validEncounters[Math.floor(Math.random() * validEncounters.length)];
    return this.getNPC(selected.npcId) || null;
  }
  
  /**
   * Get NPCs by faction
   */
  getNPCsByFaction(faction: string): NPC[] {
    const npcs: NPC[] = [];
    
    this.npcRegistry.forEach(npc => {
      if (npc.faction === faction) {
        const state = this.getNPCState(npc.id);
        if (state && !state.isDead) {
          npcs.push(npc);
        }
      }
    });
    
    return npcs;
  }
  
  /**
   * Get quest giver NPCs
   */
  getQuestGivers(): NPC[] {
    const npcs: NPC[] = [];
    
    this.npcRegistry.forEach(npc => {
      if (npc.questGiver) {
        const state = this.getNPCState(npc.id);
        if (state && !state.isDead) {
          npcs.push(npc);
        }
      }
    });
    
    return npcs;
  }
  
  /**
   * Get merchant NPCs
   */
  getMerchants(): NPC[] {
    const npcs: NPC[] = [];
    
    this.npcRegistry.forEach(npc => {
      if (npc.merchant) {
        const state = this.getNPCState(npc.id);
        if (state && !state.isDead) {
          npcs.push(npc);
        }
      }
    });
    
    return npcs;
  }
  
  /**
   * Save NPC states (for game saving)
   */
  saveStates(): string {
    const statesArray: any[] = [];
    
    this.npcStates.forEach((state, id) => {
      statesArray.push({
        ...state,
        relationship: {
          ...state.relationship,
          flags: Array.from(state.relationship.flags)
        },
        customFlags: Array.from(state.customFlags.entries())
      });
    });
    
    return JSON.stringify(statesArray);
  }
  
  /**
   * Load NPC states (for game loading)
   */
  loadStates(savedData: string): void {
    try {
      const statesArray = JSON.parse(savedData);
      
      statesArray.forEach((saved: any) => {
        const state: NPCState = {
          ...saved,
          relationship: {
            ...saved.relationship,
            flags: new Set(saved.relationship.flags)
          },
          customFlags: new Map(saved.customFlags)
        };
        
        this.npcStates.set(state.npcId, state);
      });
    } catch (error) {
      console.error("Failed to load NPC states:", error);
    }
  }
  
  /**
   * Reset all NPC states
   */
  resetAllStates(): void {
    this.npcStates.clear();
    
    // Re-initialize all registered NPCs
    this.npcRegistry.forEach(npc => {
      this.registerNPC(npc);
    });
  }
}

// Export singleton instance
export const npcManager = new NPCManager();