import type { StoryNode, ChoiceConfig } from "../components/story/StoryNavigator";
import type { 
  NPC, 
  DialogueNode, 
  DialogueTree, 
  DialogueChoice,
  DialogueCondition,
  DialogueEffect,
  NPCRelationship
} from "./types";
import { player } from "../store/player";

/**
 * Dialogue System - Manages NPC conversations
 * Integrates with the existing StoryNode system
 */
export class DialogueSystem {
  private currentNPC: NPC | null = null;
  private currentDialogue: DialogueTree | null = null;
  private currentNodeId: string | null = null;
  private relationship: NPCRelationship | null = null;

  /**
   * Start a conversation with an NPC
   */
  startConversation(npc: NPC, relationship: NPCRelationship): StoryNode {
    this.currentNPC = npc;
    this.relationship = relationship;
    
    // Get dialogue tree (can be dynamic function)
    this.currentDialogue = typeof npc.dialogueTree === 'function' 
      ? npc.dialogueTree() 
      : npc.dialogueTree;
    
    // Start at greeting node
    this.currentNodeId = 'greeting';
    
    // Track interaction
    relationship.totalInteractions++;
    relationship.lastInteraction = new Date();
    
    return this.createStoryNode('greeting');
  }

  /**
   * Check if a dialogue condition is met
   */
  checkCondition(condition: DialogueCondition): boolean {
    if (condition.minCharm && player.stats.charm < condition.minCharm) return false;
    if (condition.minStr && player.stats.str < condition.minStr) return false;
    if (condition.minInt && player.stats.int < condition.minInt) return false;
    if (condition.minRelationship && this.relationship && 
        this.relationship.level < condition.minRelationship) return false;
    if (condition.hasItem && !player.equipment.includes(condition.hasItem)) return false;
    if (condition.flag && !this.relationship?.flags.has(condition.flag)) return false;
    // TODO: Add quest checking when quest system is implemented
    
    return true;
  }

  /**
   * Apply dialogue effects
   */
  applyEffects(effect: DialogueEffect): void {
    if (!effect) return;
    
    // Relationship changes
    if (effect.relationship && this.relationship) {
      this.relationship.level = Math.max(-100, Math.min(100, 
        this.relationship.level + effect.relationship));
    }
    
    // Item transactions
    if (effect.giveItem) {
      player.equipment.push(effect.giveItem);
    }
    if (effect.takeItem) {
      const index = player.equipment.indexOf(effect.takeItem);
      if (index > -1) player.equipment.splice(index, 1);
    }
    
    // Flags
    if (effect.setFlag && this.relationship) {
      this.relationship.flags.add(effect.setFlag);
    }
    if (effect.clearFlag && this.relationship) {
      this.relationship.flags.delete(effect.clearFlag);
    }
    
    // Quest management
    if (effect.startQuest && this.relationship) {
      this.relationship.questsGiven.push(effect.startQuest);
    }
    if (effect.completeQuest && this.relationship) {
      this.relationship.questsCompleted.push(effect.completeQuest);
    }
    
    // TODO: Add gold transactions when economy system is implemented
  }

  /**
   * Convert dialogue node to StoryNode for rendering
   */
  private createStoryNode(nodeId: string): StoryNode {
    if (!this.currentDialogue || !this.currentNPC) {
      return {
        id: 'error',
        text: 'Error: No active conversation',
        next: () => null
      };
    }
    
    const dialogueNode = this.currentDialogue[nodeId];
    if (!dialogueNode) {
      return {
        id: 'error',
        text: 'Error: Invalid dialogue node',
        next: () => null
      };
    }
    
    // Apply node effects when displayed
    if (dialogueNode.effects) {
      this.applyEffects(dialogueNode.effects);
    }
    
    // Build the text with NPC name
    const text = `${this.currentNPC.name}: "${dialogueNode.text}"`;
    
    // Handle auto-next nodes (no player choices)
    if (dialogueNode.autoNext) {
      return {
        id: `dialogue-${nodeId}`,
        text,
        next: () => this.createStoryNode(dialogueNode.autoNext!)
      };
    }
    
    // Handle end nodes
    if (dialogueNode.isEnd || !dialogueNode.choices || dialogueNode.choices.length === 0) {
      return {
        id: `dialogue-${nodeId}`,
        text: text + '\n\n' + (this.currentNPC.farewellText || '[Conversation ends]'),
        next: () => null
      };
    }
    
    // Build choices from dialogue choices
    return {
      id: `dialogue-${nodeId}`,
      text: text + '\n\n[response]',
      choices: {
        response: (): ChoiceConfig => {
          const availableChoices = this.getAvailableChoices(dialogueNode.choices!);
          
          return {
            variant: "text",
            list: availableChoices.map(choice => choice.text)
          };
        }
      },
      next: (choices) => {
        const selectedText = choices.response;
        const selectedChoice = dialogueNode.choices?.find(c => c.text === selectedText);
        
        if (!selectedChoice) return null;
        
        // Apply choice effects
        if (selectedChoice.effects) {
          this.applyEffects(selectedChoice.effects);
        }
        
        // Move to next node
        if (selectedChoice.nextNodeId) {
          return this.createStoryNode(selectedChoice.nextNodeId);
        }
        
        // End conversation
        return null;
      }
    };
  }

  /**
   * Get available choices based on conditions
   */
  private getAvailableChoices(choices: DialogueChoice[]): DialogueChoice[] {
    return choices.filter(choice => {
      // Skip hidden choices if conditions not met
      if (choice.hidden && choice.conditions) {
        return this.checkCondition(choice.conditions);
      }
      
      // Show choice but may be disabled if visible
      return true;
    });
  }

  /**
   * Create a simple talk interaction for basic NPCs
   */
  static createSimpleTalk(npc: NPC, text: string): StoryNode {
    return {
      id: `talk-${npc.id}`,
      text: `${npc.name}: "${text}"`,
      next: () => null
    };
  }

  /**
   * Create a merchant interaction
   */
  static createMerchantDialogue(npc: NPC): DialogueTree {
    return {
      greeting: {
        id: 'greeting',
        text: npc.greetingText || `Welcome to my shop! What can I do for you?`,
        choices: [
          {
            text: "Show me what you're selling",
            nextNodeId: 'shop'
          },
          {
            text: "I have items to sell",
            nextNodeId: 'buy'
          },
          {
            text: "Just browsing",
            nextNodeId: 'farewell'
          }
        ]
      },
      shop: {
        id: 'shop',
        text: "Here's what I have available:",
        choices: [
          {
            text: "Back",
            nextNodeId: 'greeting'
          },
          {
            text: "Leave",
            nextNodeId: 'farewell'
          }
        ]
      },
      buy: {
        id: 'buy',
        text: "Let me see what you've got...",
        choices: [
          {
            text: "Back",
            nextNodeId: 'greeting'
          },
          {
            text: "Leave",
            nextNodeId: 'farewell'
          }
        ]
      },
      farewell: {
        id: 'farewell',
        text: "Come back anytime!",
        isEnd: true
      }
    };
  }

  /**
   * Create relationship-based dialogue variations
   */
  static getRelationshipGreeting(npc: NPC, relationship: NPCRelationship): string {
    const level = relationship.level;
    
    if (level >= 75) {
      return `${npc.name} greets you warmly as a dear friend.`;
    } else if (level >= 50) {
      return `${npc.name} smiles as you approach.`;
    } else if (level >= 25) {
      return `${npc.name} nods in acknowledgment.`;
    } else if (level >= 0) {
      return `${npc.name} regards you neutrally.`;
    } else if (level >= -25) {
      return `${npc.name} looks at you with suspicion.`;
    } else if (level >= -50) {
      return `${npc.name} scowls at your presence.`;
    } else if (level >= -75) {
      return `${npc.name} barely contains their hostility.`;
    } else {
      return `${npc.name} radiates hatred toward you.`;
    }
  }
}

/**
 * Helper function to create NPC encounter in story
 */
export function createNPCEncounter(npc: NPC, introText?: string): StoryNode {
  const intro = introText || `You encounter ${npc.name}, ${npc.description}`;
  
  return {
    id: `encounter-${npc.id}`,
    text: `${intro}\n\n[action]`,
    choices: {
      action: (): ChoiceConfig => ({
        variant: "text",
        list: [
          "Talk",
          "Examine", 
          "Leave"
        ]
      })
    },
    next: (choices) => {
      switch(choices.action) {
        case "Talk":
          // This would connect to dialogue system
          return DialogueSystem.createSimpleTalk(npc, npc.greetingText);
        case "Examine":
          return {
            id: `examine-${npc.id}`,
            text: `${npc.name} is a ${npc.race} ${npc.role}. ${npc.description}`,
            next: () => null
          };
        default:
          return {
            id: 'leave',
            text: `You continue on your way.`,
            next: () => null
          };
      }
    }
  };
}