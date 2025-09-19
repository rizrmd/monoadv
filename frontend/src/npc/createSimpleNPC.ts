import type { NPC } from "./types";

/**
 * Helper to create simple NPCs with basic dialogue
 */
export function createSimpleNPC(
  id: string,
  name: string,
  race: string,
  role: string,
  description: string,
  locationId: string,
  shardId: string,
  greetingDialogue: string,
  questGiver: boolean = false
): NPC {
  return {
    id,
    name,
    race,
    role,
    description,
    locationId,
    shardId,
    questGiver,
    
    dialogueTree: {
      greeting: {
        id: "greeting",
        text: greetingDialogue,
        choices: [
          { text: "Tell me about yourself.", nextNodeId: "about" },
          { text: "What is this place?", nextNodeId: "location" },
          { text: "Goodbye.", nextNodeId: "farewell" }
        ]
      },
      about: {
        id: "about",
        text: `I am ${name}, ${role}. ${description}`,
        choices: [{ text: "I see.", nextNodeId: "farewell" }]
      },
      location: {
        id: "location",
        text: `You're in ${locationId}, part of ${shardId}.`,
        choices: [{ text: "Thank you.", nextNodeId: "farewell" }]
      },
      farewell: {
        id: "farewell",
        text: "Farewell, traveler.",
        isEnd: true
      }
    },
    
    greetingText: `${name} acknowledges your presence.`,
    isUnique: true,
    canDie: true
  };
}