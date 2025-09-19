import type { NPC, DialogueTree } from "../../types";

const createDialogue = (): DialogueTree => ({
  greeting: {
    id: "greeting",
    text: "A massive troll tends to glowing mushrooms with surprising gentleness. 'Ah, visitor. Welcome to my gardens. Don't touch the purple ones - they bite.'",
    choices: [
      {
        text: "They bite?",
        nextNodeId: "biting_mushrooms"
      },
      {
        text: "Beautiful garden!",
        nextNodeId: "garden_compliment",
        effects: { relationship: 10 }
      },
      {
        text: "I need mushrooms for healing.",
        nextNodeId: "healing_request"
      },
      {
        text: "Are you Grokmar?",
        nextNodeId: "introduction"
      }
    ]
  },
  
  biting_mushrooms: {
    id: "biting_mushrooms",
    text: "Oh yes! Carnivorous variety. Developed after the Sundering. They eat cave insects mostly, but they're not picky. See those teeth?",
    choices: [
      {
        text: "Fascinating! How do they work?",
        nextNodeId: "mushroom_biology",
        effects: { relationship: 5 }
      },
      {
        text: "That's terrifying.",
        nextNodeId: "mushroom_fear"
      },
      {
        text: "Can they be weaponized?",
        nextNodeId: "mushroom_weapons"
      }
    ]
  },
  
  garden_compliment: {
    id: "garden_compliment",
    text: "You have good eyes! Forty years I've worked these caves. Each mushroom has personality, needs, wants. They sing when happy, you know?",
    choices: [
      {
        text: "They sing?",
        nextNodeId: "singing_mushrooms"
      },
      {
        text: "You can understand them?",
        nextNodeId: "mushroom_communication"
      },
      {
        text: "Could you teach me?",
        nextNodeId: "cultivation_lessons",
        conditions: { minInt: 10 }
      }
    ]
  },
  
  healing_request: {
    id: "healing_request",
    text: "Hmm. Healing, yes. But recently, something's wrong. Bad spores spreading. Making creatures violent. Even my gentle varieties turn aggressive.",
    effects: { startQuest: "spore_investigation" },
    choices: [
      {
        text: "I could help investigate.",
        nextNodeId: "help_offer",
        effects: { relationship: 15 }
      },
      {
        text: "What kind of spores?",
        nextNodeId: "spore_details"
      },
      {
        text: "Just give me safe ones.",
        nextNodeId: "safe_mushrooms"
      }
    ]
  },
  
  mushroom_communication: {
    id: "mushroom_communication",
    text: "Not words, but... feelings. Vibrations. The mycelium network connects them all. Sometimes I think they're smarter than us. They remember everything.",
    choices: [
      {
        text: "Remember everything?",
        nextNodeId: "mushroom_memory"
      },
      {
        text: "Are they conscious?",
        nextNodeId: "mushroom_consciousness"
      },
      {
        text: "That's just your imagination.",
        nextNodeId: "skeptical",
        effects: { relationship: -5 }
      }
    ]
  },
  
  mushroom_memory: {
    id: "mushroom_memory",
    text: "The network stores information. Deaths, births, footsteps, conversations. Some say if you eat the right ones, you can see the past. But it's dangerous.",
    effects: { setFlag: "knows_memory_mushrooms" },
    choices: [
      {
        text: "I'd like to try that.",
        nextNodeId: "memory_mushroom_request"
      },
      {
        text: "What makes it dangerous?",
        nextNodeId: "memory_danger"
      },
      {
        text: "Have you tried it?",
        nextNodeId: "grokmar_experience"
      }
    ]
  },
  
  farewell: {
    id: "farewell",
    text: "Walk carefully through the gardens. The mushrooms remember those who treat them well... and those who don't.",
    isEnd: true
  }
});

export const grokmar: NPC = {
  id: "grokmar",
  name: "Grokmar the Gardener",
  title: "Master Cultivator",
  race: "troll",
  role: "Mushroom Expert",
  description: "A surprisingly gentle troll who has mastered the cultivation of Caverndeep's vast mushroom forests.",
  
  locationId: "mushroom_megalopolis",
  shardId: "caverndeep",
  
  questGiver: true,
  merchant: true,
  trainer: true,
  
  dialogueTree: createDialogue,
  greetingText: "The troll gardener looks up from his glowing mushrooms.",
  farewellText: "May the spores guide you well.",
  
  initialRelationship: 5,
  faction: "mushroom_cultivators",
  
  isUnique: true,
  canDie: true,
  respawns: false,
  
  stats: {
    hp: 180,
    mp: 40,
    str: 22,
    int: 14,
    agi: 8,
    luck: 10,
    charm: 12
  },
  level: 20,
  
  // Merchant properties
  goldAmount: 500,
  inventory: [
    { itemId: "healing_mushroom", quantity: 10, infinite: true },
    { itemId: "glowing_spores", quantity: 5, infinite: true },
    { itemId: "memory_cap", quantity: 1, infinite: false }
  ],
  
  teachesSkills: ["mushroom_cultivation", "spore_identification"],
  trainingCost: 100
};