import type { NPC, DialogueTree } from "../../types";
import { player } from "../../../store/player";

const createDialogue = (): DialogueTree => ({
  greeting: {
    id: "greeting",
    text: "The Goblin King's eyes glow with an eerie mineral light as he regards you from his throne of living stone. 'Another awakened one... How interesting.'",
    choices: [
      {
        text: "Your Majesty.",
        nextNodeId: "respectful",
        effects: { relationship: 5 }
      },
      {
        text: "What do you mean, 'awakened'?",
        nextNodeId: "awakened_question"
      },
      {
        text: "[Bow deeply]",
        nextNodeId: "formal",
        effects: { relationship: 10 }
      },
      {
        text: "Nice chair you got there.",
        nextNodeId: "casual",
        effects: { relationship: -5 }
      }
    ]
  },
  
  respectful: {
    id: "respectful",
    text: "Ah, one with manners. So rare these days. The minerals whisper of your arrival, you know. They speak of all who pass through my domain.",
    choices: [
      {
        text: "What do the minerals tell you about me?",
        nextNodeId: "mineral_knowledge"
      },
      {
        text: "How long have you ruled here?",
        nextNodeId: "eternal_rule"
      },
      {
        text: "I seek passage through your realm.",
        nextNodeId: "passage"
      }
    ]
  },
  
  formal: {
    id: "formal",
    text: "Such formality! You honor the old ways. Few remember that goblins once stood as equals to any race. Before the Sundering, before... everything changed.",
    choices: [
      {
        text: "Tell me about before the Sundering.",
        nextNodeId: "sundering_tale"
      },
      {
        text: "What changed for the goblins?",
        nextNodeId: "goblin_history"
      },
      {
        text: "The old ways are worth preserving.",
        nextNodeId: "tradition",
        effects: { relationship: 5 }
      }
    ]
  },
  
  casual: {
    id: "casual",
    text: "The throne growls at your insolence, but I find it... amusing. Do you know this 'chair' is alive? It feeds me, sustains me, makes me eternal.",
    choices: [
      {
        text: "Eternal? How does that work?",
        nextNodeId: "eternal_rule"
      },
      {
        text: "Sounds uncomfortable.",
        nextNodeId: "throne_discomfort"
      },
      {
        text: "My apologies, Your Majesty.",
        nextNodeId: "apology",
        effects: { relationship: 5 }
      }
    ]
  },
  
  awakened_question: {
    id: "awakened_question",
    text: "You woke with no memories, yes? Like all of us. Every soul in these shattered realms suffers the same curse. We call it the Awakening.",
    choices: [
      {
        text: "Do you know what causes it?",
        nextNodeId: "awakening_cause"
      },
      {
        text: "Have you lost your memories too?",
        nextNodeId: "king_memories"
      },
      {
        text: "Is there a cure?",
        nextNodeId: "memory_cure"
      }
    ]
  },
  
  mineral_knowledge: {
    id: "mineral_knowledge",
    text: `The minerals sing of you... A ${player.race} of unusual potential. They sense power within you, dormant but growing. Interesting...`,
    choices: [
      {
        text: "Can you teach me about this power?",
        nextNodeId: "power_teaching",
        conditions: { minCharm: 10 }
      },
      {
        text: "The minerals... they're magical?",
        nextNodeId: "magical_minerals"
      },
      {
        text: "I don't believe in prophecies.",
        nextNodeId: "skeptical"
      }
    ]
  },
  
  eternal_rule: {
    id: "eternal_rule",
    text: "Centuries? Millennia? Time loses meaning when you cannot die. The throne's minerals course through my veins, replacing blood, replacing mortality itself.",
    choices: [
      {
        text: "Is immortality worth the price?",
        nextNodeId: "immortality_price"
      },
      {
        text: "Can you ever leave the throne?",
        nextNodeId: "throne_prison"
      },
      {
        text: "You must have seen much history.",
        nextNodeId: "historical_knowledge"
      }
    ]
  },
  
  passage: {
    id: "passage",
    text: "Passage is earned, not given. But I'm not unreasonable. Help my kingdom, and the paths shall open for you.",
    choices: [
      {
        text: "What kind of help do you need?",
        nextNodeId: "quest_offer"
      },
      {
        text: "I'll find my own way.",
        nextNodeId: "independent"
      },
      {
        text: "[Charm] Surely we can come to an arrangement?",
        nextNodeId: "charm_attempt",
        conditions: { minCharm: 12 }
      }
    ]
  },
  
  quest_offer: {
    id: "quest_offer",
    text: "The mushroom forests are growing wild. My trolls report strange spores that drive creatures mad. Investigate this, and you'll have my favor.",
    effects: { startQuest: "mad_spores" },
    choices: [
      {
        text: "I'll look into it.",
        nextNodeId: "quest_accept",
        effects: { relationship: 10 }
      },
      {
        text: "What's in it for me?",
        nextNodeId: "quest_reward"
      },
      {
        text: "Maybe later.",
        nextNodeId: "quest_decline"
      }
    ]
  },
  
  sundering_tale: {
    id: "sundering_tale",
    text: "The dragons' greed tore the world apart. Or so they say. But I was here, even then, and the truth... the truth is more complex. The Makers had already left. The Breakers merely finished what was started.",
    choices: [
      {
        text: "The Makers?",
        nextNodeId: "makers_info"
      },
      {
        text: "You survived the Sundering?",
        nextNodeId: "survival_story"
      },
      {
        text: "What really happened?",
        nextNodeId: "truth_seeking"
      }
    ]
  },
  
  immortality_price: {
    id: "immortality_price",
    text: "Every gift has its curse. I rule eternal, but I am also prisoner eternal. The throne sustains me, but I sustain it in return. We are one now, the stone and I.",
    choices: [
      {
        text: "That sounds like a nightmare.",
        nextNodeId: "nightmare_agreement"
      },
      {
        text: "But you have power.",
        nextNodeId: "power_discussion"
      },
      {
        text: "Would you choose differently?",
        nextNodeId: "regret_question"
      }
    ]
  },
  
  charm_attempt: {
    id: "charm_attempt",
    text: "Ha! Your silver tongue is noted. Very well, bring me a rare mineral sample from the Deep Dark, and I'll grant you passage. Less dangerous than the spore investigation, at least.",
    effects: { startQuest: "mineral_collection", relationship: 5 },
    choices: [
      {
        text: "Deal.",
        nextNodeId: "deal_accepted"
      },
      {
        text: "Where is the Deep Dark?",
        nextNodeId: "deep_dark_location"
      }
    ]
  },
  
  makers_info: {
    id: "makers_info",
    text: "The ones who built the world before. They left artifacts, structures, impossible things. Some say they were gods. I say they were something else. Something that grew bored with their creation.",
    choices: [
      {
        text: "Why would they abandon their creation?",
        nextNodeId: "abandonment_theory"
      },
      {
        text: "Have you found any artifacts?",
        nextNodeId: "artifact_knowledge"
      },
      {
        text: "Perhaps they had no choice but to leave.",
        nextNodeId: "forced_departure"
      }
    ]
  },
  
  farewell: {
    id: "farewell",
    text: "Go then, awakened one. The minerals will remember you. They remember everything that passes through stone.",
    isEnd: true
  }
});

export const kingSkritchnik: NPC = {
  id: "king_skritchnik",
  name: "King Skritchnik the Eternal",
  title: "Goblin King of Caverndeep",
  race: "goblin",
  role: "Immortal Ruler",
  description: "An ancient goblin king fused with his throne of living stone, sustained by cave minerals that grant him immortality.",
  
  locationId: "dripping_throne",
  shardId: "caverndeep",
  
  questGiver: true,
  informant: true,
  
  dialogueTree: createDialogue,
  greetingText: "The Goblin King acknowledges your presence with eyes that glow like deep minerals.",
  farewellText: "May the stones remember you kindly.",
  
  initialRelationship: 0,
  faction: "caverndeep_throne",
  
  isUnique: true,
  canDie: false, // Immortal
  
  stats: {
    hp: 500,
    mp: 200,
    str: 25,
    int: 30,
    agi: 10,
    luck: 20,
    charm: 35
  },
  level: 50
};