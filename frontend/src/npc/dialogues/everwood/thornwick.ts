import type { NPC } from "../../types";

export const thornwick: NPC = {
  id: "thornwick",
  name: "Thornwick",
  race: "halfling",
  role: "Time Keeper",
  description: "Maintains temporal stability in Rootcrown",
  
  locationId: "rootcrown",
  shardId: "everwood",
  
  questGiver: true,
  
  dialogueTree: {
    greeting: {
      id: "greeting",
      text: "Oh! You're three seconds late. Or early. Time gets confusing here. I'm Thornwick, I keep the clocks... more or less.",
      choices: [
        { text: "Time is confusing here?", nextNodeId: "time_confusion" },
        { text: "Nice to meet you.", nextNodeId: "friendly" }
      ]
    },
    time_confusion: {
      id: "time_confusion",
      text: "Rootcrown grows downward from the edge of reality. Each level has its own timeflow. Tuesday on level three might be Thursday on level five!",
      isEnd: true
    },
    friendly: {
      id: "friendly", 
      text: "Likewise! If you need to know what time it is, just ask. Though the answer might not help much!",
      isEnd: true
    }
  },
  
  greetingText: "The halfling checks several different watches, all showing different times.",
  isUnique: true,
  canDie: true
};