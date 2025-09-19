import type { NPC, DialogueTree } from "../../types";

const createDialogue = (): DialogueTree => ({
  greeting: {
    id: "greeting",
    text: "WE... ARE... MANY... The colony speaks as one through countless fungal bodies. WE... SENSE... YOUR... THOUGHTS...",
    choices: [
      {
        text: "What are you?",
        nextNodeId: "what_are_you"
      },
      {
        text: "Stay out of my mind!",
        nextNodeId: "mind_invasion",
        effects: { relationship: -5 }
      },
      {
        text: "[Int] Establish mental connection",
        nextNodeId: "mental_link",
        conditions: { minInt: 15 }
      },
      {
        text: "I mean no harm.",
        nextNodeId: "peaceful"
      }
    ]
  },
  
  what_are_you: {
    id: "what_are_you",
    text: "WE... WERE... ONCE... SEPARATE... NOW... ONE... The spores united us. Thousands of minds, one purpose. One growth. One hunger.",
    choices: [
      {
        text: "What is your purpose?",
        nextNodeId: "colony_purpose"
      },
      {
        text: "Are you dangerous?",
        nextNodeId: "danger_question"
      },
      {
        text: "How did this happen?",
        nextNodeId: "origin_story"
      }
    ]
  },
  
  mental_link: {
    id: "mental_link",
    text: "YOUR... MIND... STRONG... WE SHARE... KNOWLEDGE... *Visions of vast mycelium networks, ancient memories stored in spores, the truth of Caverndeep's depths*",
    effects: { 
      setFlag: "sporelord_mental_link",
      relationship: 20
    },
    choices: [
      {
        text: "Show me more.",
        nextNodeId: "deep_knowledge"
      },
      {
        text: "This is overwhelming!",
        nextNodeId: "break_link"
      },
      {
        text: "What is in the deepest caves?",
        nextNodeId: "deep_caves_secret"
      }
    ]
  },
  
  colony_purpose: {
    id: "colony_purpose",
    text: "GROW... SPREAD... REMEMBER... We archive all. Every death feeds us. Every memory preserves. When the Sundering ends, we will remember for all.",
    choices: [
      {
        text: "You think the Sundering will end?",
        nextNodeId: "sundering_end"
      },
      {
        text: "You're collecting memories?",
        nextNodeId: "memory_collection"
      },
      {
        text: "That's disturbing.",
        nextNodeId: "disturbed_response"
      }
    ]
  },
  
  deep_caves_secret: {
    id: "deep_caves_secret",
    text: "BELOW... OLDER... THING... SLEEPS... Pre-Sundering. Pre-Makers. It dreams, and its dreams leak upward. Creating us. Changing us. Warning: Do not wake it.",
    effects: { 
      setFlag: "knows_deep_secret",
      startQuest: "ancient_sleeper"
    },
    choices: [
      {
        text: "What is this thing?",
        nextNodeId: "sleeper_identity"
      },
      {
        text: "How do you know this?",
        nextNodeId: "knowledge_source"
      },
      {
        text: "I should investigate.",
        nextNodeId: "investigate_sleeper"
      }
    ]
  },
  
  memory_collection: {
    id: "memory_collection",
    text: "YOUR... KIND... FORGETS... WE... PRESERVE... Eat our fruits, see the past. But warning: some memories should stay buried.",
    choices: [
      {
        text: "I want to remember.",
        nextNodeId: "memory_offer"
      },
      {
        text: "Why should some stay buried?",
        nextNodeId: "dangerous_memories"
      },
      {
        text: "No thanks.",
        nextNodeId: "decline_memory"
      }
    ]
  },
  
  farewell: {
    id: "farewell",
    text: "WE... WATCH... WE... WAIT... WE... REMEMBER... You are now part of the memory. Forever.",
    isEnd: true
  }
});

export const sporelord: NPC = {
  id: "sporelord",
  name: "The Sporelord",
  title: "Living Colony",
  race: "fungal_entity",
  role: "Collective Consciousness",
  description: "A sentient mushroom colony with a shared hive mind, composed of thousands of individual fungi.",
  
  locationId: "mushroom_megalopolis",
  shardId: "caverndeep",
  
  questGiver: true,
  informant: true,
  
  dialogueTree: createDialogue,
  greetingText: "The air fills with spores as countless mushrooms turn toward you in unison.",
  farewellText: "WE... NEVER... TRULY... PART...",
  
  initialRelationship: -10, // Alien and unsettling
  faction: "fungal_collective",
  
  isUnique: true,
  canDie: false, // Can't kill a whole colony
  
  stats: {
    hp: 300,
    mp: 150,
    str: 5,
    int: 35,
    agi: 1,
    luck: 15,
    charm: 3
  },
  level: 25
};