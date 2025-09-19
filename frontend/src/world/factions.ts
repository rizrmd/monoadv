export interface Faction {
  id: string;
  name: string;
  description: string;
  type: "political" | "economic" | "military" | "religious" | "criminal" | "scholarly";
  headquarters: string; // Location ID
  influence: Record<string, number>; // Influence level (0-10) per Shard
  leaders: Leader[];
  goals: string[];
  methods: string[];
  allies: string[]; // Other faction IDs
  enemies: string[]; // Other faction IDs
  membershipRequirements: string[];
  benefits: string[];
  reputation: number; // -100 to 100
}

export interface Leader {
  name: string;
  race: string;
  title: string;
  description: string;
  personality: string[];
  secrets?: string[];
}

export const factions: Record<string, Faction> = {
  // Major Political Factions
  shard_council: {
    id: "shard_council",
    name: "The Shard Council",
    description: "Representatives from each realm meet in neutral void-space to maintain peace and order across the Shattered Realms.",
    type: "political",
    headquarters: "waystation_alpha",
    influence: {
      caverndeep: 5,
      everwood: 7,
      driftlands: 9,
      scorched_expanse: 6,
      endless_fleet: 6,
      frozen_peaks: 5,
      rotlands: 3,
      forgotten_sanctum: 7,
      chainlands: 2,
      crimson_fields: 4,
      athenaeum: 8
    },
    leaders: [
      {
        name: "Councilor Seraphina",
        race: "elf",
        title: "Council Speaker",
        description: "Ancient elf who remembers the world before the Sundering",
        personality: ["Diplomatic", "Weary", "Secretive"],
        secrets: ["Knows the true cause of the Sundering", "Has a pact with the Void Mother"]
      },
      {
        name: "Ambassador Grimjaw",
        race: "orc",
        title: "Caverndeep Representative",
        description: "Surprisingly eloquent orc diplomat",
        personality: ["Pragmatic", "Honorable", "Fierce"],
        secrets: ["Was once a warlord", "Seeks reunification through conquest"]
      }
    ],
    goals: [
      "Maintain peace between Shards",
      "Regulate inter-Shard travel",
      "Prevent another Sundering",
      "Find way to reunite the Shards"
    ],
    methods: [
      "Diplomatic negotiations",
      "Trade sanctions",
      "Peace-keeping forces",
      "Information control"
    ],
    allies: ["merchant_covenant", "knowledge_keepers"],
    enemies: ["eternal_legions", "void_cult"],
    membershipRequirements: [
      "Appointed by Shard government",
      "Pass neutrality tests",
      "Swear binding oaths"
    ],
    benefits: [
      "Diplomatic immunity",
      "Access to all Shards",
      "Council resources",
      "Void-walking permits"
    ],
    reputation: 60
  },

  merchant_covenant: {
    id: "merchant_covenant",
    name: "The Merchant Covenant",
    description: "Powerful trade guild controlling inter-Shard commerce and maintaining the economy across the Shattered Realms.",
    type: "economic",
    headquarters: "grand_bazaar",
    influence: {
      caverndeep: 6,
      everwood: 7,
      driftlands: 10,
      scorched_expanse: 8,
      endless_fleet: 9,
      frozen_peaks: 5,
      rotlands: 4,
      forgotten_sanctum: 6,
      chainlands: 7,
      crimson_fields: 3,
      athenaeum: 5
    },
    leaders: [
      {
        name: "Merchant Prince Avalon",
        race: "human",
        title: "Covenant Chairman",
        description: "Wealthiest individual in the Shattered Realms",
        personality: ["Greedy", "Brilliant", "Ruthless"],
        secrets: ["Monopolizing Shard crystals", "Funding private army"]
      },
      {
        name: "Goldscale",
        race: "dragonborn",
        title: "Master of Coin",
        description: "Former dragon who hoards wealth instead of gold",
        personality: ["Obsessive", "Calculating", "Patient"]
      }
    ],
    goals: [
      "Control all inter-Shard trade",
      "Establish universal currency",
      "Maximize profits",
      "Create trade monopolies"
    ],
    methods: [
      "Economic manipulation",
      "Trade route control",
      "Price fixing",
      "Corporate espionage"
    ],
    allies: ["shard_council", "skyship_guild"],
    enemies: ["chain_breakers", "crimson_raiders"],
    membershipRequirements: [
      "Significant capital investment",
      "Proven trade success",
      "Covenant approval",
      "Annual tribute payment"
    ],
    benefits: [
      "Trade route access",
      "Merchant protection",
      "Reduced tariffs",
      "Market information"
    ],
    reputation: 40
  },

  warden_authority: {
    id: "warden_authority",
    name: "The Warden Authority",
    description: "Mysterious organization that controls the Chainlands prison realm and has influence across all Shards through their 'rehabilitation' programs.",
    type: "military",
    headquarters: "central_panopticon",
    influence: {
      caverndeep: 4,
      everwood: 3,
      driftlands: 5,
      scorched_expanse: 4,
      endless_fleet: 3,
      frozen_peaks: 2,
      rotlands: 6,
      forgotten_sanctum: 4,
      chainlands: 10,
      crimson_fields: 7,
      athenaeum: 2
    },
    leaders: [
      {
        name: "The Warden",
        race: "unknown",
        title: "Supreme Authority",
        description: "Never seen, possibly not even corporeal",
        personality: ["Omniscient", "Impartial", "Merciless"],
        secrets: ["May be an AI from before Sundering", "Possibly multiple entities"]
      },
      {
        name: "Executor Thane",
        race: "warforged",
        title: "Chief Enforcer",
        description: "Mechanical being that enforces Warden's will",
        personality: ["Emotionless", "Efficient", "Incorruptible"]
      }
    ],
    goals: [
      "Maintain order through fear",
      "Expand prison network",
      "Judge all beings",
      "Create perfect surveillance state"
    ],
    methods: [
      "Mass surveillance",
      "Imprisonment",
      "Behavioral modification",
      "Information gathering"
    ],
    allies: ["none"],
    enemies: ["chain_breakers", "liberation_front"],
    membershipRequirements: [
      "Complete loyalty to Warden",
      "Pass psychological screening",
      "Submit to constant monitoring",
      "Forsake previous allegiances"
    ],
    benefits: [
      "Authority in all Shards",
      "Access to prisoner labor",
      "Advanced surveillance tech",
      "Legal immunity"
    ],
    reputation: -40
  },

  eternal_legions: {
    id: "eternal_legions",
    name: "The Eternal Legions",
    description: "Armies of the Crimson Fields seeking to spread eternal war across all Shards, believing conflict is the natural state.",
    type: "military",
    headquarters: "war_tent_eternal",
    influence: {
      caverndeep: 6,
      everwood: 2,
      driftlands: 3,
      scorched_expanse: 7,
      endless_fleet: 5,
      frozen_peaks: 8,
      rotlands: 4,
      forgotten_sanctum: 3,
      chainlands: 6,
      crimson_fields: 10,
      athenaeum: 1
    },
    leaders: [
      {
        name: "General Bloodfist",
        race: "orc",
        title: "Eternal Commander",
        description: "Has died 10,000 times and keeps fighting",
        personality: ["Brutal", "Tactical", "War-obsessed"],
        secrets: ["Remembers every death", "Seeks final death"]
      },
      {
        name: "The Crimson Prophet",
        race: "tiefling",
        title: "War Priest",
        description: "Preaches the gospel of eternal conflict",
        personality: ["Fanatic", "Charismatic", "Mad"]
      }
    ],
    goals: [
      "Spread war to all Shards",
      "Recruit eternal warriors",
      "Prove might makes right",
      "Create warrior paradise"
    ],
    methods: [
      "Military conquest",
      "Warrior recruitment",
      "Combat trials",
      "War propaganda"
    ],
    allies: ["crimson_raiders", "blood_pact"],
    enemies: ["shard_council", "peace_weavers"],
    membershipRequirements: [
      "Prove combat prowess",
      "Die in battle at least once",
      "Swear eternal war oath",
      "Abandon peaceful life"
    ],
    benefits: [
      "Resurrection in Crimson Fields",
      "Elite combat training",
      "Legendary weapons",
      "Battle glory"
    ],
    reputation: -60
  },

  knowledge_keepers: {
    id: "knowledge_keepers",
    name: "The Knowledge Keepers",
    description: "Librarians and scholars who control information flow and trade knowledge as currency across the Shards.",
    type: "scholarly",
    headquarters: "the_index",
    influence: {
      caverndeep: 3,
      everwood: 8,
      driftlands: 6,
      scorched_expanse: 5,
      endless_fleet: 4,
      frozen_peaks: 4,
      rotlands: 2,
      forgotten_sanctum: 9,
      chainlands: 3,
      crimson_fields: 1,
      athenaeum: 10
    },
    leaders: [
      {
        name: "The Blind Librarian",
        race: "elf",
        title: "Chief Archivist",
        description: "Blinded himself to safely read forbidden books",
        personality: ["Wise", "Cautious", "Mysterious"],
        secrets: ["Knows location of Lost Shard", "Has read the Book of Unmaking"]
      },
      {
        name: "Index",
        race: "warforged",
        title: "Living Catalog",
        description: "Sentient catalog system that knows all book locations",
        personality: ["Logical", "Helpful", "Overwhelming"]
      }
    ],
    goals: [
      "Preserve all knowledge",
      "Control information flow",
      "Prevent dangerous knowledge spread",
      "Document everything"
    ],
    methods: [
      "Information brokering",
      "Memory trading",
      "Book preservation",
      "Censorship when necessary"
    ],
    allies: ["shard_council", "memory_merchants"],
    enemies: ["book_burners", "chaos_scribes"],
    membershipRequirements: [
      "Literacy in multiple languages",
      "Contribute unique knowledge",
      "Take oath of preservation",
      "Submit memories for archiving"
    ],
    benefits: [
      "Access to all libraries",
      "Forbidden knowledge permits",
      "Memory enhancement",
      "Word magic training"
    ],
    reputation: 70
  },

  // Criminal and Underground Factions
  chain_breakers: {
    id: "chain_breakers",
    name: "The Chain Breakers",
    description: "Underground network dedicated to freeing prisoners and destroying the Warden Authority's control.",
    type: "criminal",
    headquarters: "underground_railroad",
    influence: {
      caverndeep: 7,
      everwood: 4,
      driftlands: 6,
      scorched_expanse: 5,
      endless_fleet: 5,
      frozen_peaks: 3,
      rotlands: 8,
      forgotten_sanctum: 4,
      chainlands: 9,
      crimson_fields: 5,
      athenaeum: 3
    },
    leaders: [
      {
        name: "Liberty",
        race: "changeling",
        title: "The Keymaster",
        description: "Can become anyone, opens any lock",
        personality: ["Idealistic", "Reckless", "Inspiring"],
        secrets: ["Former Warden agent", "Multiple identities across Shards"]
      },
      {
        name: "Broken-Chain Boris",
        race: "half-orc",
        title: "Freedom Fighter",
        description: "Escaped the Chainlands seven times",
        personality: ["Determined", "Scarred", "Protective"]
      }
    ],
    goals: [
      "Destroy the Warden Authority",
      "Free all prisoners",
      "Expose Warden secrets",
      "Create rehabilitation alternatives"
    ],
    methods: [
      "Prison breaks",
      "Underground railroad",
      "Sabotage",
      "Information warfare"
    ],
    allies: ["liberation_front", "memory_thieves"],
    enemies: ["warden_authority", "bounty_hunters_guild"],
    membershipRequirements: [
      "Help free a prisoner",
      "Evade Warden surveillance",
      "Prove commitment to freedom",
      "Risk everything"
    ],
    benefits: [
      "Safe houses across Shards",
      "New identity services",
      "Lock-picking training",
      "Underground support"
    ],
    reputation: 30
  },

  void_cult: {
    id: "void_cult",
    name: "The Void Cult",
    description: "Worshippers of the Void Mother who seek to dissolve all Shards back into primordial nothingness.",
    type: "religious",
    headquarters: "the_confluence",
    influence: {
      caverndeep: 4,
      everwood: 2,
      driftlands: 3,
      scorched_expanse: 5,
      endless_fleet: 4,
      frozen_peaks: 6,
      rotlands: 7,
      forgotten_sanctum: 8,
      chainlands: 5,
      crimson_fields: 3,
      athenaeum: 2
    },
    leaders: [
      {
        name: "The Void Speaker",
        race: "human",
        title: "High Priest of Nothingness",
        description: "Claims to hear the Void Mother's whispers",
        personality: ["Mad", "Prophetic", "Nihilistic"],
        secrets: ["Actually communicates with something", "Planning mass void ritual"]
      },
      {
        name: "Null",
        race: "warforged",
        title: "Void Walker",
        description: "Partially exists in void space",
        personality: ["Detached", "Omniscient", "Terrifying"]
      }
    ],
    goals: [
      "Return all to the void",
      "Commune with Void Mother",
      "Dissolve reality's boundaries",
      "Achieve perfect nothingness"
    ],
    methods: [
      "Void rituals",
      "Reality destruction",
      "Conversion through madness",
      "Void corruption spreading"
    ],
    allies: ["chaos_scribes", "entropy_guild"],
    enemies: ["shard_council", "reality_anchors"],
    membershipRequirements: [
      "Survive void exposure",
      "Embrace nihilism",
      "Sacrifice something precious",
      "Accept void madness"
    ],
    benefits: [
      "Void walking ability",
      "Immunity to madness",
      "Void Mother's blessing",
      "See between realities"
    ],
    reputation: -80
  },

  memory_merchants: {
    id: "memory_merchants",
    name: "The Memory Merchants",
    description: "Traders who deal in extracted memories, selling experiences, skills, and knowledge to the highest bidder.",
    type: "economic",
    headquarters: "night_market",
    influence: {
      caverndeep: 5,
      everwood: 7,
      driftlands: 8,
      scorched_expanse: 6,
      endless_fleet: 5,
      frozen_peaks: 6,
      rotlands: 4,
      forgotten_sanctum: 9,
      chainlands: 6,
      crimson_fields: 3,
      athenaeum: 8
    },
    leaders: [
      {
        name: "The Merchant of Moments",
        race: "changeling",
        title: "Memory Broker",
        description: "Has lived a thousand lives through traded memories",
        personality: ["Enigmatic", "Manipulative", "Knowledgeable"],
        secrets: ["Steals memories from the sleeping", "Building memory monopoly"]
      },
      {
        name: "Forget-Me-Not",
        race: "gnome",
        title: "Memory Alchemist",
        description: "Distills memories into consumable form",
        personality: ["Scientific", "Amoral", "Curious"]
      }
    ],
    goals: [
      "Monopolize memory trade",
      "Create memory banks",
      "Develop memory technology",
      "Map collective consciousness"
    ],
    methods: [
      "Memory extraction",
      "Experience trading",
      "Memory modification",
      "Consciousness theft"
    ],
    allies: ["knowledge_keepers", "merchant_covenant"],
    enemies: ["identity_guards", "mind_shields"],
    membershipRequirements: [
      "Trade valuable memory",
      "Learn extraction techniques",
      "Build memory network",
      "Maintain client confidentiality"
    ],
    benefits: [
      "Access to any experience",
      "Skill downloads",
      "Memory modification services",
      "Forget painful memories"
    ],
    reputation: 20
  },

  // Religious and Mystical Factions
  shard_singers: {
    id: "shard_singers",
    name: "The Shard Singers",
    description: "Mystics who believe each Shard has a consciousness and work to commune with these entities.",
    type: "religious",
    headquarters: "bog_heart",
    influence: {
      caverndeep: 6,
      everwood: 9,
      driftlands: 4,
      scorched_expanse: 7,
      endless_fleet: 8,
      frozen_peaks: 7,
      rotlands: 10,
      forgotten_sanctum: 5,
      chainlands: 3,
      crimson_fields: 5,
      athenaeum: 6
    },
    leaders: [
      {
        name: "The Bog Witch",
        race: "witch-kin",
        title: "Prime Singer",
        description: "First to hear a Shard's voice",
        personality: ["Mystical", "Connected", "Otherworldly"],
        secrets: ["The Shards are alive and afraid", "Planning to wake all Shards"]
      },
      {
        name: "Echo",
        race: "elf",
        title: "Resonance Keeper",
        description: "Maintains harmony between Shard songs",
        personality: ["Peaceful", "Sensitive", "Prophetic"]
      }
    ],
    goals: [
      "Awaken all Shard consciousnesses",
      "Establish communication with Shards",
      "Heal the Shards' trauma",
      "Achieve Shard unity"
    ],
    methods: [
      "Ritual communion",
      "Shard meditation",
      "Resonance manipulation",
      "Consciousness bridging"
    ],
    allies: ["peace_weavers", "world_menders"],
    enemies: ["void_cult", "shard_exploiters"],
    membershipRequirements: [
      "Hear a Shard's voice",
      "Achieve deep resonance",
      "Respect Shard consciousness",
      "Practice daily communion"
    ],
    benefits: [
      "Enhanced Shard powers",
      "Speak with Shard spirits",
      "Environmental control",
      "Prophetic visions"
    ],
    reputation: 50
  },

  the_reunifiers: {
    id: "the_reunifiers",
    name: "The Reunifiers",
    description: "Dwarven-led faction obsessed with physically reuniting the Shattered Realms through engineering and magic.",
    type: "scholarly",
    headquarters: "broken_bridge",
    influence: {
      caverndeep: 7,
      everwood: 5,
      driftlands: 9,
      scorched_expanse: 4,
      endless_fleet: 6,
      frozen_peaks: 8,
      rotlands: 3,
      forgotten_sanctum: 7,
      chainlands: 4,
      crimson_fields: 5,
      athenaeum: 6
    },
    leaders: [
      {
        name: "Master Builder Ironforge",
        race: "dwarf",
        title: "Chief Architect",
        description: "Designed the Broken Bridge and refuses to give up",
        personality: ["Stubborn", "Brilliant", "Obsessive"],
        secrets: ["Has blueprint for reunification", "Hiding critical failure data"]
      },
      {
        name: "Bridgekeeper Solan",
        race: "human",
        title: "Project Coordinator",
        description: "Manages impossible logistics across Shards",
        personality: ["Organized", "Stressed", "Hopeful"]
      }
    ],
    goals: [
      "Build bridges between Shards",
      "Reverse the Sundering",
      "Create stable void paths",
      "Unite all realms physically"
    ],
    methods: [
      "Mega-engineering projects",
      "Void stabilization",
      "Shard anchoring",
      "Reality manipulation"
    ],
    allies: ["shard_council", "techno_guild"],
    enemies: ["void_cult", "isolation_league"],
    membershipRequirements: [
      "Engineering expertise",
      "Contribute to projects",
      "Share reunification vision",
      "Work across Shards"
    ],
    benefits: [
      "Access to ancient blueprints",
      "Advanced engineering tools",
      "Cross-Shard work permits",
      "Historical recognition"
    ],
    reputation: 65
  },

  // Mercenary and Independent Factions
  void_walkers_guild: {
    id: "void_walkers_guild",
    name: "The Void Walkers Guild",
    description: "Professional guides who navigate the dangerous void paths between Shards for those who can afford their services.",
    type: "economic",
    headquarters: "waystation_alpha",
    influence: {
      caverndeep: 6,
      everwood: 6,
      driftlands: 7,
      scorched_expanse: 6,
      endless_fleet: 6,
      frozen_peaks: 6,
      rotlands: 6,
      forgotten_sanctum: 6,
      chainlands: 6,
      crimson_fields: 6,
      athenaeum: 6
    },
    leaders: [
      {
        name: "Mad Molly",
        race: "human",
        title: "Guildmaster",
        description: "Most experienced void walker, completely insane",
        personality: ["Mad", "Reliable", "Unpredictable"],
        secrets: ["Knows safe path to Lost Shard", "Not actually mad"]
      },
      {
        name: "Navigator Zephyr",
        race: "merfolk",
        title: "Route Master",
        description: "Maps void currents like ocean tides",
        personality: ["Methodical", "Cautious", "Professional"]
      }
    ],
    goals: [
      "Map all void paths",
      "Monopolize void travel",
      "Ensure safe passage",
      "Explore the unknown"
    ],
    methods: [
      "Void navigation",
      "Path discovery",
      "Client protection",
      "Route monopolization"
    ],
    allies: ["merchant_covenant", "explorer_society"],
    enemies: ["void_pirates", "reality_storms"],
    membershipRequirements: [
      "Survive 10 void walks",
      "Discover new path",
      "Pay guild dues",
      "Accept madness risk"
    ],
    benefits: [
      "Safe void passage",
      "Guild protection",
      "Access to void maps",
      "Emergency extraction"
    ],
    reputation: 55
  },

  crimson_raiders: {
    id: "crimson_raiders",
    name: "The Crimson Raiders",
    description: "Warriors who raid across Shards, taking what they want through force and selling their services as mercenaries.",
    type: "military",
    headquarters: "bone_hill",
    influence: {
      caverndeep: 7,
      everwood: 3,
      driftlands: 4,
      scorched_expanse: 8,
      endless_fleet: 6,
      frozen_peaks: 5,
      rotlands: 5,
      forgotten_sanctum: 3,
      chainlands: 7,
      crimson_fields: 9,
      athenaeum: 2
    },
    leaders: [
      {
        name: "Raid Captain Skullsplitter",
        race: "orc",
        title: "Raid Leader",
        description: "Never lost a raid, never shown mercy",
        personality: ["Brutal", "Strategic", "Greedy"],
        secrets: ["Planning massive multi-Shard raid", "Has hidden treasure vaults"]
      },
      {
        name: "Bloodhawk",
        race: "dragonborn",
        title: "Air Raid Commander",
        description: "Leads flying raids from stolen skyships",
        personality: ["Daring", "Reckless", "Charismatic"]
      }
    ],
    goals: [
      "Accumulate wealth through force",
      "Establish raider empire",
      "Control trade through fear",
      "Live by might makes right"
    ],
    methods: [
      "Raids and pillaging",
      "Protection rackets",
      "Mercenary services",
      "Intimidation"
    ],
    allies: ["eternal_legions", "void_pirates"],
    enemies: ["merchant_covenant", "shard_council"],
    membershipRequirements: [
      "Prove combat skill",
      "Successful raid participation",
      "Share plunder with crew",
      "Follow raider code"
    ],
    benefits: [
      "Share of plunder",
      "Combat training",
      "Raider protection",
      "Access to black markets"
    ],
    reputation: -50
  }
};

// Faction relationships and dynamics
export const factionRelationships = {
  alliances: [
    {
      factions: ["shard_council", "merchant_covenant"],
      reason: "Economic stability maintains political order"
    },
    {
      factions: ["chain_breakers", "liberation_front"],
      reason: "Common enemy in Warden Authority"
    },
    {
      factions: ["knowledge_keepers", "memory_merchants"],
      reason: "Information and memory are related commodities"
    },
    {
      factions: ["eternal_legions", "crimson_raiders"],
      reason: "War creates opportunities for raiding"
    }
  ],
  conflicts: [
    {
      factions: ["warden_authority", "chain_breakers"],
      reason: "Fundamental opposition on imprisonment"
    },
    {
      factions: ["void_cult", "shard_council"],
      reason: "Destruction versus preservation of reality"
    },
    {
      factions: ["merchant_covenant", "crimson_raiders"],
      reason: "Trade disruption hurts profits"
    },
    {
      factions: ["knowledge_keepers", "book_burners"],
      reason: "Preservation versus destruction of knowledge"
    }
  ],
  neutral: [
    {
      factions: ["void_walkers_guild"],
      reason: "Maintains neutrality to serve all clients"
    },
    {
      factions: ["shard_singers"],
      reason: "Focused on spiritual matters, not politics"
    }
  ]
};

// Get faction influence in a specific Shard
export function getFactionInfluence(factionId: string, shardId: string): number {
  const faction = factions[factionId];
  if (!faction) return 0;
  return faction.influence[shardId] || 0;
}

// Get dominant faction in a Shard
export function getDominantFaction(shardId: string): Faction | undefined {
  let maxInfluence = 0;
  let dominantFaction: Faction | undefined;
  
  Object.values(factions).forEach(faction => {
    const influence = faction.influence[shardId] || 0;
    if (influence > maxInfluence) {
      maxInfluence = influence;
      dominantFaction = faction;
    }
  });
  
  return dominantFaction;
}

// Check if factions are allies
export function areFactionsAllied(faction1Id: string, faction2Id: string): boolean {
  const faction1 = factions[faction1Id];
  const faction2 = factions[faction2Id];
  
  if (!faction1 || !faction2) return false;
  
  return faction1.allies.includes(faction2Id) || faction2.allies.includes(faction1Id);
}

// Check if factions are enemies
export function areFactionsEnemies(faction1Id: string, faction2Id: string): boolean {
  const faction1 = factions[faction1Id];
  const faction2 = factions[faction2Id];
  
  if (!faction1 || !faction2) return false;
  
  return faction1.enemies.includes(faction2Id) || faction2.enemies.includes(faction1Id);
}

// Get faction reputation description
export function getFactionReputationDesc(reputation: number): string {
  if (reputation >= 80) return "Revered";
  if (reputation >= 60) return "Honored";
  if (reputation >= 40) return "Respected";
  if (reputation >= 20) return "Neutral";
  if (reputation >= 0) return "Tolerated";
  if (reputation >= -20) return "Disliked";
  if (reputation >= -40) return "Hated";
  if (reputation >= -60) return "Despised";
  return "Mortal Enemy";
}

// Get factions by type
export function getFactionsByType(type: Faction["type"]): Faction[] {
  return Object.values(factions).filter(faction => faction.type === type);
}

// Get faction leader by name
export function getFactionLeader(factionId: string, leaderName: string): Leader | undefined {
  const faction = factions[factionId];
  if (!faction) return undefined;
  
  return faction.leaders.find(leader => leader.name === leaderName);
}