import type { StoryNode, ChoiceConfig } from "../components/story/StoryNavigator";
import { npcManager } from "./npcManager";
import { createNPCEncounter } from "./dialogue";
import { player } from "../store/player";
import type { NPC } from "./types";

/**
 * Create a story node that shows NPCs in a location
 */
export function createLocationWithNPCs(
  locationId: string,
  baseText: string,
  nextNode?: () => StoryNode | null
): StoryNode {
  const npcs = npcManager.getNPCsInLocation(locationId);
  
  if (npcs.length === 0) {
    return {
      id: `location-${locationId}`,
      text: baseText,
      next: nextNode || (() => null)
    };
  }
  
  // Build text with NPC descriptions
  let text = baseText + "\n\n";
  
  npcs.forEach(npc => {
    if (npcManager.hasMetNPC(npc.id)) {
      text += `${npc.name} is here. `;
    } else {
      text += `You see ${npc.description}. `;
    }
  });
  
  text += "\n\n[action]";
  
  return {
    id: `location-${locationId}`,
    text,
    choices: {
      action: (): ChoiceConfig => {
        const choices = npcs.map(npc => `Talk to ${npc.name}`);
        choices.push("Continue exploring");
        
        return {
          variant: "text",
          list: choices
        };
      }
    },
    next: (choices) => {
      const action = choices.action;
      
      // Check if talking to an NPC
      for (const npc of npcs) {
        if (action === `Talk to ${npc.name}`) {
          return startNPCConversation(npc, nextNode);
        }
      }
      
      // Continue exploring
      return nextNode ? nextNode() : null;
    }
  };
}

/**
 * Start conversation with an NPC
 */
function startNPCConversation(
  npc: NPC,
  returnNode?: () => StoryNode | null
): StoryNode | null {
  const dialogueNode = npcManager.startDialogue(npc.id);
  
  if (!dialogueNode) {
    return {
      id: "no-dialogue",
      text: `${npc.name} doesn't seem interested in talking.`,
      next: returnNode || (() => null)
    };
  }
  
  // Chain the return node after dialogue ends
  const originalNext = dialogueNode.next;
  dialogueNode.next = (choices) => {
    const result = originalNext ? originalNext(choices) : null;
    
    // If dialogue ended, return to location
    if (!result && returnNode) {
      return returnNode();
    }
    
    return result;
  };
  
  return dialogueNode;
}

/**
 * Add NPC encounter to existing story node
 */
export function addNPCToStoryNode(
  storyNode: StoryNode,
  npcId: string,
  encounterText?: string
): StoryNode {
  const npc = npcManager.getNPC(npcId);
  
  if (!npc) return storyNode;
  
  // Modify the text to include NPC
  const npcText = encounterText || `\n\n${npc.name} is here.`;
  const originalText = storyNode.text;
  
  // Check if choices already exist
  if (!storyNode.choices) {
    storyNode.text = originalText + npcText + " [talk]";
    storyNode.choices = {
      talk: (): ChoiceConfig => ({
        variant: "text",
        list: ["Talk", "Ignore"]
      })
    };
    
    const originalNext = storyNode.next;
    storyNode.next = (choices) => {
      if (choices.talk === "Talk") {
        return startNPCConversation(npc, () => originalNext ? originalNext(choices) : null);
      }
      return originalNext ? originalNext(choices) : null;
    };
  }
  
  return storyNode;
}

/**
 * Check if player meets dialogue conditions
 */
export function meetsDialogueConditions(conditions: any): boolean {
  if (!conditions) return true;
  
  if (conditions.minCharm && player.stats.charm < conditions.minCharm) return false;
  if (conditions.minStr && player.stats.str < conditions.minStr) return false;
  if (conditions.minInt && player.stats.int < conditions.minInt) return false;
  if (conditions.minAgi && player.stats.agi < conditions.minAgi) return false;
  if (conditions.hasItem && !player.equipment.includes(conditions.hasItem)) return false;
  if (conditions.hasQuest && !player.activeQuests.includes(conditions.hasQuest)) return false;
  if (conditions.completedQuest && !player.completedQuests.includes(conditions.completedQuest)) return false;
  
  return true;
}

/**
 * Create a random NPC encounter
 */
export function createRandomEncounter(locationId: string): StoryNode | null {
  const npcs = npcManager.getNPCsInLocation(locationId);
  
  if (npcs.length === 0) return null;
  
  // Random chance of encounter (30%)
  if (Math.random() > 0.3) return null;
  
  const npc = npcs[Math.floor(Math.random() * npcs.length)];
  
  return createNPCEncounter(npc, `You encounter ${npc.name}!`);
}

/**
 * Initialize NPC system
 */
export function initializeNPCSystem(): void {
  // Import and register all NPCs
  import("./npcDatabase").then(module => {
    module.initializeNPCs();
    console.log("NPC system initialized with", module.ALL_NPCS.length, "NPCs");
  });
}

/**
 * Create story node for entering a location with NPCs
 */
export function enterLocationWithNPCs(
  locationId: string,
  locationName: string,
  locationDescription: string
): StoryNode {
  const npcs = npcManager.getNPCsInLocation(locationId);
  
  let text = `You enter ${locationName}.\n\n${locationDescription}`;
  
  if (npcs.length > 0) {
    text += "\n\nYou notice:";
    npcs.forEach(npc => {
      text += `\n- ${npc.name} (${npc.role})`;
    });
    text += "\n\n[action]";
    
    return {
      id: `enter-${locationId}`,
      text,
      choices: {
        action: (): ChoiceConfig => {
          const actions: string[] = [];
          npcs.forEach(npc => {
            actions.push(`Talk to ${npc.name}`);
          });
          actions.push("Explore the area");
          actions.push("Leave");
          
          return {
            variant: "text",
            list: actions
          };
        }
      },
      next: (choices) => {
        const action = choices.action;
        
        // Check if talking to NPC
        for (const npc of npcs) {
          if (action === `Talk to ${npc.name}`) {
            return startNPCConversation(npc, () => 
              enterLocationWithNPCs(locationId, locationName, locationDescription)
            );
          }
        }
        
        if (action === "Explore the area") {
          return {
            id: "explore",
            text: "You explore the area more thoroughly...",
            next: () => enterLocationWithNPCs(locationId, locationName, locationDescription)
          };
        }
        
        // Leave
        return null;
      }
    };
  }
  
  // No NPCs in location
  return {
    id: `enter-${locationId}`,
    text: text + "\n\nThe area seems deserted.",
    next: () => null
  };
}