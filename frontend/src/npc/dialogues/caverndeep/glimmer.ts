import type { NPC, DialogueTree } from "../../types";

const createDialogue = (): DialogueTree => ({
  greeting: {
    id: "greeting",
    text: "A small kobold in jester's garb does a backflip, bells jingling. 'Oh! A new face! How exciting! I'm Glimmer, keeper of laughs and... other things.'",
    choices: [
      {
        text: "Other things?",
        nextNodeId: "spy_hint"
      },
      {
        text: "Nice acrobatics!",
        nextNodeId: "compliment",
        effects: { relationship: 5 }
      },
      {
        text: "Are you the court jester?",
        nextNodeId: "jester_role"
      },
      {
        text: "I don't have time for this.",
        nextNodeId: "dismissive",
        effects: { relationship: -5 }
      }
    ]
  },
  
  spy_hint: {
    id: "spy_hint",
    text: "*whispers* 'Secrets, of course! A jester hears everything. People think we're furniture with bells. They talk, we listen, everyone wins!'",
    choices: [
      {
        text: "What kind of secrets?",
        nextNodeId: "secret_types"
      },
      {
        text: "That's... actually clever.",
        nextNodeId: "clever_recognition",
        effects: { relationship: 10 }
      },
      {
        text: "Sounds like spying to me.",
        nextNodeId: "spy_accusation"
      }
    ]
  },
  
  compliment: {
    id: "compliment",
    text: "Oh, you noticed! I practice every day! The King likes his entertainment lively. Though between you and me, I think he just likes the sound of the bells. Minerals make him hear things differently.",
    choices: [
      {
        text: "What's wrong with his hearing?",
        nextNodeId: "king_condition"
      },
      {
        text: "You must see a lot in the throne room.",
        nextNodeId: "throne_room_secrets"
      },
      {
        text: "Can you teach me a trick?",
        nextNodeId: "acrobat_lesson",
        conditions: { minAgi: 10 }
      }
    ]
  },
  
  jester_role: {
    id: "jester_role",
    text: "Jester, spy, message-runner, professional survivor! In the Dripping Throne, you wear many hats. Mine just happens to have bells!",
    choices: [
      {
        text: "Professional survivor?",
        nextNodeId: "survival_tips"
      },
      {
        text: "Do you enjoy serving the King?",
        nextNodeId: "king_opinion"
      },
      {
        text: "Any messages for me?",
        nextNodeId: "message_check"
      }
    ]
  },
  
  secret_types: {
    id: "secret_types",
    text: "Oh, all sorts! Like how the mushroom farmers are hiding the best crops. Or that strange humming from the sealed tunnel. Or the fact that the King talks to his throne when he thinks no one's listening...",
    choices: [
      {
        text: "Tell me about the sealed tunnel.",
        nextNodeId: "sealed_tunnel",
        effects: { setFlag: "knows_sealed_tunnel" }
      },
      {
        text: "What does the King say to his throne?",
        nextNodeId: "throne_conversations"
      },
      {
        text: "[Charm] I could make it worth your while for more info.",
        nextNodeId: "bribe_attempt",
        conditions: { minCharm: 8 }
      }
    ]
  },
  
  throne_room_secrets: {
    id: "throne_room_secrets",
    text: "Every goblin prince plotting, every troll complaint, every kobold scheme! The throne room is better than any tavern for gossip. Want to know a secret?",
    choices: [
      {
        text: "Always.",
        nextNodeId: "share_secret"
      },
      {
        text: "If it's safe to know.",
        nextNodeId: "cautious_secret"
      },
      {
        text: "I don't want to get involved.",
        nextNodeId: "no_involvement"
      }
    ]
  },
  
  sealed_tunnel: {
    id: "sealed_tunnel",
    text: "Shh! *looks around nervously* 'East of the mushroom groves. They sealed it after... things... started coming out. But lately, the seal's been cracking. And that humming... it's getting louder.'",
    effects: { startQuest: "investigate_sealed_tunnel" },
    choices: [
      {
        text: "What kind of things?",
        nextNodeId: "tunnel_creatures"
      },
      {
        text: "I'll check it out.",
        nextNodeId: "accept_investigation",
        effects: { relationship: 15 }
      },
      {
        text: "Sounds dangerous.",
        nextNodeId: "danger_acknowledgment"
      }
    ]
  },
  
  survival_tips: {
    id: "survival_tips",
    text: "Rule one: Make them laugh. Hard to execute someone mid-giggle. Rule two: Know everything, say nothing. Rule three: Always have an exit planned. Want to know my current exit?",
    choices: [
      {
        text: "Sure, tell me.",
        nextNodeId: "exit_plan"
      },
      {
        text: "That's very wise.",
        nextNodeId: "wisdom_recognition",
        effects: { relationship: 5 }
      },
      {
        text: "Sounds paranoid.",
        nextNodeId: "paranoid_response"
      }
    ]
  },
  
  bribe_attempt: {
    id: "bribe_attempt",
    text: "*eyes light up* 'Oh, a trader of secrets! I like you! Bring me something shiny - really shiny - and I'll tell you about the prince who's planning something very stupid.'",
    effects: { startQuest: "glimmer_shiny_trade", relationship: 10 },
    choices: [
      {
        text: "Define 'shiny'.",
        nextNodeId: "shiny_definition"
      },
      {
        text: "Deal.",
        nextNodeId: "trade_accepted"
      },
      {
        text: "Maybe later.",
        nextNodeId: "trade_postponed"
      }
    ]
  },
  
  share_secret: {
    id: "share_secret",
    text: "*whispers excitedly* 'Prince Skritch, the King's third son, has been meeting with the troll shamans. They're planning something about the 'awakening curse'. But if the King knew...'",
    effects: { setFlag: "knows_prince_plot" },
    choices: [
      {
        text: "Should we tell the King?",
        nextNodeId: "tell_king_question"
      },
      {
        text: "What are they planning?",
        nextNodeId: "plot_details"
      },
      {
        text: "This could be valuable information.",
        nextNodeId: "information_value"
      }
    ]
  },
  
  farewell: {
    id: "farewell",
    text: "*does a little bow with jingling bells* 'Remember, in Caverndeep, the stones have eyes, the mushrooms have ears, and the jesters have both! Hehe!'",
    isEnd: true
  }
});

export const glimmer: NPC = {
  id: "glimmer",
  name: "Glimmer",
  title: "Court Jester of the Dripping Throne",
  race: "kobold",
  role: "Jester and Spy",
  description: "A clever kobold who uses their position as court jester to gather secrets and survive in the dangerous politics of the Goblin King's court.",
  
  locationId: "dripping_throne",
  shardId: "caverndeep",
  
  questGiver: true,
  informant: true,
  
  dialogueTree: createDialogue,
  greetingText: "The kobold jester jingles over with a mischievous grin.",
  farewellText: "Keep your secrets close and your shinies closer!",
  
  initialRelationship: 10, // Friendly by nature
  faction: "caverndeep_throne",
  
  isUnique: true,
  canDie: true,
  respawns: false,
  
  stats: {
    hp: 45,
    mp: 30,
    str: 6,
    int: 16,
    agi: 18,
    luck: 20,
    charm: 14
  },
  level: 12
};