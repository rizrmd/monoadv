import type { NPC } from "../../types";

export const queenSilviana: NPC = {
  id: "queen_silviana",
  name: "Queen Silviana the Eternal",
  race: "elf",
  role: "Immortal Queen",
  description: "Rules from before the Sundering",
  
  locationId: "rootcrown",
  shardId: "everwood",
  
  questGiver: true,
  
  dialogueTree: {
    greeting: {
      id: "greeting",
      text: "Time flows differently around me, child. I have seen the rise and fall of ages. What brings you to Rootcrown?",
      choices: [
        { text: "Your Majesty.", nextNodeId: "respectful" },
        { text: "Tell me of the Sundering.", nextNodeId: "sundering" },
        { text: "I seek wisdom.", nextNodeId: "wisdom" }
      ]
    },
    respectful: {
      id: "respectful",
      text: "Such manners are rare in these fractured times. You honor the old ways.",
      isEnd: true
    },
    sundering: {
      id: "sundering",
      text: "I remember when the world was whole. The pain of its breaking echoes still in every elf's heart.",
      isEnd: true
    },
    wisdom: {
      id: "wisdom",
      text: "Wisdom comes with time, and time is all I have. Remember: the trees remember everything.",
      isEnd: true
    }
  },
  
  greetingText: "The Eternal Queen regards you with ancient eyes.",
  isUnique: true,
  canDie: false
};