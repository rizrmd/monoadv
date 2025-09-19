export interface Deity {
  id: string;
  name: string;
  title: string;
  domain: string[];
  description: string;
  alignment: string;
  symbol: string;
  worshippers: string[]; // Race/faction IDs
  holyPlaces: string[]; // Location IDs
  teachings: string[];
  miracles?: string[];
  demands?: string[];
  avatar?: string; // Physical form description
}

export interface Myth {
  id: string;
  name: string;
  category: "creation" | "destruction" | "prophecy" | "heroic" | "cautionary";
  description: string;
  significance: string;
  believedBy: string[]; // Race/faction IDs
  evidence?: string[]; // Things that support the myth
  contradictions?: string[]; // Things that contradict it
}

export interface Prophecy {
  id: string;
  name: string;
  description: string;
  signs: string[];
  interpretation: string;
  believers: string[]; // Faction IDs
  status: "unfulfilled" | "partially_fulfilled" | "fulfilled" | "prevented";
  consequences?: string;
}

export interface Religion {
  id: string;
  name: string;
  description: string;
  deities: string[]; // Deity IDs
  mythology: string[]; // Myth IDs
  practices: string[];
  holyDays: string[];
  taboos: string[];
  afterlife: string;
}

// The Pantheon of the Shattered Realms
export const deities: Record<string, Deity> = {
  // The Three Truths Deities
  the_makers: {
    id: "the_makers",
    name: "The Makers",
    title: "The Lost Architects",
    domain: ["Creation", "Order", "Perfection"],
    description: "The original builders of the unified world who vanished during or before the Sundering. No one knows if they were gods, aliens, or something else.",
    alignment: "Lawful Unknown",
    symbol: "An incomplete circle with radiating lines",
    worshippers: ["dwarves", "reunifiers", "builders"],
    holyPlaces: ["broken_bridge", "forgotten_sanctum"],
    teachings: [
      "The world was once perfect and whole",
      "Creation is the highest calling",
      "The Makers will return when the world is ready"
    ],
    miracles: [
      "Pre-Sundering artifacts still function",
      "Dwarven forges sometimes produce impossible items",
      "Broken Bridge stands despite physics"
    ],
    demands: [
      "Build and create",
      "Preserve the old ways",
      "Seek reunification"
    ]
  },

  the_breakers: {
    id: "the_breakers",
    name: "The Breakers",
    title: "The Dragon Gods of Ruin",
    domain: ["Destruction", "Greed", "Power"],
    description: "The dragons whose war shattered the world. Now cursed to walk as Dragonborn, they are both reviled and secretly worshipped.",
    alignment: "Chaotic Evil",
    symbol: "A broken dragon skull",
    worshippers: ["dragonborn", "crimson_raiders", "power_seekers"],
    holyPlaces: ["dragons_last_stand", "crimson_fields"],
    teachings: [
      "Power is the only truth",
      "The strong deserve to rule",
      "Destruction brings opportunity"
    ],
    miracles: [
      "Dragonborn breath weapons",
      "Dragons crystallized at moment of death",
      "Some claim to hear dragon voices"
    ],
    demands: [
      "Accumulate power at any cost",
      "Never show weakness",
      "Honor the memory of true dragons"
    ],
    avatar: "The crystallized dragon corpses found across Shards"
  },

  the_menders: {
    id: "the_menders",
    name: "The Menders",
    title: "The Prophesied Saviors",
    domain: ["Healing", "Unity", "Hope"],
    description: "Future heroes prophesied to reunite the Shards and heal the world. They haven't appeared yet, but many claim to be them.",
    alignment: "Neutral Good",
    symbol: "Interlocking Shard pieces forming a whole",
    worshippers: ["reunifiers", "shard_council", "hope_seekers"],
    holyPlaces: ["waystation_alpha", "neutral_zone"],
    teachings: [
      "The world can be healed",
      "Unity is stronger than division",
      "Every being has a role in restoration"
    ],
    miracles: [
      "Spontaneous Shard connections",
      "Miraculous healings at connection points",
      "Visions of unified world"
    ],
    demands: [
      "Work toward reunification",
      "Bridge differences between peoples",
      "Maintain hope despite evidence"
    ]
  },

  // Major Deities
  void_mother: {
    id: "void_mother",
    name: "The Void Mother",
    title: "Goddess of the Empty Between",
    domain: ["Void", "Madness", "Possibility"],
    description: "The consciousness of the void itself, both terrifying and maternal. She births and devours realities.",
    alignment: "True Neutral (Alien)",
    symbol: "An empty circle with tendrils",
    worshippers: ["void_cult", "void_walkers", "the_mad"],
    holyPlaces: ["the_confluence", "void_between"],
    teachings: [
      "All comes from nothing and returns to nothing",
      "Madness is clarity",
      "The void loves all its children equally"
    ],
    miracles: [
      "Void walkers survive impossible journeys",
      "Some return from void completely changed",
      "The void sometimes answers prayers with silence"
    ],
    demands: [
      "Embrace the emptiness",
      "Feed the void with memories",
      "Accept madness as wisdom"
    ],
    avatar: "A massive feminine shadow with countless eyes seen in deep void"
  },

  the_sundered_god: {
    id: "the_sundered_god",
    name: "The Sundered God",
    title: "The Broken Divine",
    domain: ["Suffering", "Division", "Memory"],
    description: "A god who was torn apart during the Sundering, with pieces scattered across all Shards. Each piece has different personality.",
    alignment: "All alignments simultaneously",
    symbol: "A shattered mirror",
    worshippers: ["the_broken", "memory_seekers", "philosophers"],
    holyPlaces: ["every_shard_has_fragment"],
    teachings: [
      "We are all broken",
      "Division is divine punishment",
      "Collecting the pieces brings madness or enlightenment"
    ],
    miracles: [
      "Different powers in each Shard",
      "Contradictory commandments",
      "Followers sometimes hear all voices at once"
    ],
    demands: [
      "Varies by Shard",
      "Often contradictory",
      "Seek the other pieces"
    ],
    avatar: "Different in each Shard - sometimes kind, sometimes cruel"
  },

  the_eternal_warrior: {
    id: "the_eternal_warrior",
    name: "The Eternal Warrior",
    title: "God of Endless Battle",
    domain: ["War", "Death", "Resurrection"],
    description: "The divine embodiment of eternal conflict, patron of the Crimson Fields where death is temporary.",
    alignment: "Lawful Neutral",
    symbol: "Crossed swords over a phoenix",
    worshippers: ["eternal_legions", "warriors", "crimson_fields_residents"],
    holyPlaces: ["resurrection_circles", "bone_hill"],
    teachings: [
      "War is the natural state",
      "Death in battle is glory",
      "Every dawn brings new battles"
    ],
    miracles: [
      "Daily resurrection of warriors",
      "Weapons that never break in Crimson Fields",
      "Some warriors cannot die permanently"
    ],
    demands: [
      "Fight with honor",
      "Accept no permanent peace",
      "Die well and rise again"
    ],
    avatar: "The Eternal Champion who has never lost"
  },

  the_bog_consciousness: {
    id: "the_bog_consciousness",
    name: "The Bog Consciousness",
    title: "The Living Swamp God",
    domain: ["Decay", "Renewal", "Collective_Mind"],
    description: "The Rotlands itself as a living deity, absorbing all who die there into its collective consciousness.",
    alignment: "Neutral Evil",
    symbol: "A skull sprouting flowers",
    worshippers: ["witch_kin", "bullywugs", "bog_dwellers"],
    holyPlaces: ["bog_heart", "corpsebloom_garden"],
    teachings: [
      "All things decay and are reborn",
      "Individual consciousness is illusion",
      "The swamp remembers everything"
    ],
    miracles: [
      "Dead things spring to new life",
      "The swamp responds to wishes",
      "Some merge permanently with bog"
    ],
    demands: [
      "Feed the swamp with death",
      "Accept decay as blessing",
      "Join the collective eventually"
    ],
    avatar: "The pulsing Bog Heart at swamp's center"
  },

  the_word_weaver: {
    id: "the_word_weaver",
    name: "The Word Weaver",
    title: "God of Language and Reality",
    domain: ["Knowledge", "Language", "Reality_Manipulation"],
    description: "Deity who writes reality itself, every word spoken or written is part of their grand narrative.",
    alignment: "True Neutral",
    symbol: "A quill writing itself",
    worshippers: ["knowledge_keepers", "librarians", "scholars"],
    holyPlaces: ["the_index", "forbidden_stacks"],
    teachings: [
      "Words create reality",
      "Knowledge is divine power",
      "Every story is true somewhere"
    ],
    miracles: [
      "Books writing themselves",
      "Written words becoming real",
      "Living stories escaping pages"
    ],
    demands: [
      "Preserve all knowledge",
      "Create new stories",
      "Never destroy the written word"
    ]
  }
};

// Core Myths of the Shattered Realms
export const myths: Record<string, Myth> = {
  the_sundering_myth: {
    id: "the_sundering_myth",
    name: "The Great Sundering",
    category: "destruction",
    description: "The cataclysmic event that shattered the unified world into separate Shards. Multiple versions exist of what caused it.",
    significance: "Defines the current state of reality",
    believedBy: ["all"],
    evidence: [
      "The world is literally shattered",
      "Dragons are cursed to walk as mortals",
      "Pre-Sundering artifacts exist",
      "Elves remember it happening"
    ],
    contradictions: [
      "No two accounts match exactly",
      "Some claim it never happened",
      "Time paradoxes suggest multiple Sunderings"
    ]
  },

  dragon_war_myth: {
    id: "dragon_war_myth",
    name: "The Dragon War",
    category: "destruction",
    description: "Dragons fought over the world's treasures, their greed and power tearing reality apart.",
    significance: "Explains why dragons are now Dragonborn",
    believedBy: ["dragonborn", "most_races"],
    evidence: [
      "Crystallized dragon corpses",
      "Dragonborn exist as cursed dragons",
      "Scorched Expanse shows dragon fire damage"
    ],
    contradictions: [
      "Some say dragons tried to prevent Sundering",
      "Dragon crystals seem to stabilize reality"
    ]
  },

  maker_abandonment: {
    id: "maker_abandonment",
    name: "The Maker's Abandonment",
    category: "creation",
    description: "The Makers completed their work and left, viewing the Sundering as graduation, not catastrophe.",
    significance: "Suggests Sundering was intentional",
    believedBy: ["reunifiers", "dwarves", "some_scholars"],
    evidence: [
      "Pre-Sundering tech still works",
      "Patterns in Shard arrangement",
      "Hidden messages in ruins"
    ],
    contradictions: [
      "Why would perfection need shattering?",
      "Makers never communicated intent"
    ]
  },

  void_birth_myth: {
    id: "void_birth_myth",
    name: "Born from the Void",
    category: "creation",
    description: "The world was born from the Void Mother and will return to her. Sundering is just part of cosmic breathing.",
    significance: "Makes Sundering natural, not catastrophic",
    believedBy: ["void_cult", "nihilists"],
    evidence: [
      "Void exists between all things",
      "Void Mother responds to prayers",
      "Reality seems temporary"
    ],
    contradictions: [
      "Pre-void artifacts exist",
      "Some things resist void completely"
    ]
  },

  memory_plague_origin: {
    id: "memory_plague_origin",
    name: "The Awakening Curse",
    category: "cautionary",
    description: "A divine punishment causing all beings to wake without memories, forcing fresh starts.",
    significance: "Explains universal amnesia",
    believedBy: ["most_races"],
    evidence: [
      "Everyone experiences it",
      "No cure has been found",
      "Even gods seem affected"
    ],
    contradictions: [
      "Some retain fragments",
      "Books remember everything"
    ]
  },

  the_lost_shard: {
    id: "the_lost_shard",
    name: "The Lost Shard",
    category: "prophecy",
    description: "A 12th Shard exists, hidden or lost, containing the key to reunification or final destruction.",
    significance: "Hope for reunification or fear of ending",
    believedBy: ["explorers", "void_walkers", "prophets"],
    evidence: [
      "Void walkers report glimpses",
      "Mathematical models suggest 12 Shards",
      "Ancient maps show 12 pieces"
    ],
    contradictions: [
      "Only 11 Shards are known",
      "May be collective hallucination"
    ]
  },

  eternal_return: {
    id: "eternal_return",
    name: "The Eternal Return",
    category: "prophecy",
    description: "The world shatters and reforms in endless cycles. This isn't the first Sundering, nor the last.",
    significance: "Makes struggle pointless or perpetual",
    believedBy: ["philosophers", "time_mages", "fatalists"],
    evidence: [
      "Time loops in Forgotten Sanctum",
      "Déjà vu is universal",
      "Some artifacts predate known history"
    ],
    contradictions: [
      "Each Sundering seems unique",
      "Progress appears possible"
    ]
  },

  hero_prophecy: {
    id: "hero_prophecy",
    name: "The Mender's Coming",
    category: "prophecy",
    description: "Heroes will arise with power to reunite the Shards, healing the world's wounds.",
    significance: "Provides hope for restoration",
    believedBy: ["optimists", "reunifiers", "shard_council"],
    evidence: [
      "Prophecies in multiple cultures",
      "Occasional miracle healings",
      "Some claim to be Menders"
    ],
    contradictions: [
      "Many false Menders have failed",
      "Prophecy details contradictory"
    ]
  }
};

// Active Prophecies
export const prophecies: Record<string, Prophecy> = {
  the_final_war: {
    id: "the_final_war",
    name: "The Final War",
    description: "When blood flows in all Shards simultaneously, the eternal war will spread everywhere, ending only when one warrior stands.",
    signs: [
      "Crimson Fields expanding (fulfilled)",
      "Wars in 7 Shards at once (partially fulfilled)",
      "The Eternal Champion will die permanently",
      "Blood rain in all Shards"
    ],
    interpretation: "Either total war or final peace through exhaustion",
    believers: ["eternal_legions", "pacifists"],
    status: "partially_fulfilled",
    consequences: "Unknown - total war or total peace"
  },

  void_convergence: {
    id: "void_convergence",
    name: "The Void Convergence",
    description: "The void between Shards will expand until it consumes everything, returning all to primordial nothing.",
    signs: [
      "Void storms increasing (fulfilled)",
      "More void walkers going mad (fulfilled)",
      "Shards drifting apart",
      "Void Mother manifesting physically"
    ],
    interpretation: "End of everything or transformation to new existence",
    believers: ["void_cult", "doomsayers"],
    status: "partially_fulfilled",
    consequences: "Reality ends or transforms completely"
  },

  memory_restoration: {
    id: "memory_restoration",
    name: "The Great Remembering",
    description: "All lost memories will return at once, either healing the world or driving everyone mad.",
    signs: [
      "Memory fragments appearing in ice",
      "Books writing themselves",
      "Collective dreams increasing",
      "The Lost Witness will speak"
    ],
    interpretation: "Truth will either free or destroy",
    believers: ["knowledge_keepers", "memory_merchants"],
    status: "partially_fulfilled",
    consequences: "Universal enlightenment or madness"
  },

  shard_alignment: {
    id: "shard_alignment",
    name: "The Grand Alignment",
    description: "The Shards will align in their original pattern, either reuniting or shattering forever.",
    signs: [
      "Shard connections stabilizing",
      "Gravity anomalies increasing",
      "All 11 Shard Hearts beating in sync",
      "The 12th Shard returns"
    ],
    interpretation: "Reunification or permanent separation",
    believers: ["reunifiers", "shard_singers"],
    status: "unfulfilled",
    consequences: "World reunites or Shards scatter into void"
  }
};

// Major Religions
export const religions: Record<string, Religion> = {
  the_three_truths: {
    id: "the_three_truths",
    name: "Church of the Three Truths",
    description: "Worship of Makers, Breakers, and Menders as cosmic balance.",
    deities: ["the_makers", "the_breakers", "the_menders"],
    mythology: ["the_sundering_myth", "maker_abandonment", "hero_prophecy"],
    practices: [
      "Daily meditation on balance",
      "Creating and destroying in equal measure",
      "Seeking signs of Menders"
    ],
    holyDays: [
      "Sundering Day - mourning and hope",
      "Maker's Eve - night of creation",
      "Mender's Dawn - welcoming future"
    ],
    taboos: [
      "Denying any of the Three Truths",
      "Claiming to be a Mender without proof",
      "Destroying Pre-Sundering artifacts"
    ],
    afterlife: "Soul judged by all three aspects, reborn in appropriate Shard"
  },

  void_worship: {
    id: "void_worship",
    name: "The Void Embrace",
    description: "Worship of the Void Mother and acceptance of nothingness.",
    deities: ["void_mother"],
    mythology: ["void_birth_myth", "void_convergence"],
    practices: [
      "Void meditation",
      "Memory sacrifice",
      "Void walking pilgrimage"
    ],
    holyDays: [
      "Void Night - when Shards drift furthest",
      "Mother's Embrace - group void exposure",
      "Nothing Day - fast from existence"
    ],
    taboos: [
      "Fear of the void",
      "Excessive attachment to reality",
      "Refusing the Mother's call"
    ],
    afterlife: "Consciousness merges with void, becoming part of everything and nothing"
  },

  eternal_war_cult: {
    id: "eternal_war_cult",
    name: "The Eternal Legion Faith",
    description: "Belief that conflict is divine and death in battle is highest honor.",
    deities: ["the_eternal_warrior"],
    mythology: ["the_final_war"],
    practices: [
      "Daily combat training",
      "Death and resurrection rituals",
      "Battle meditation"
    ],
    holyDays: [
      "First Blood - season's first battle",
      "Death Day - celebrating fallen warriors",
      "Rising Dawn - mass resurrection ceremony"
    ],
    taboos: [
      "Cowardice in battle",
      "Permanent peace",
      "Refusing to fight"
    ],
    afterlife: "Eternal battle in divine realm, dying and rising forever"
  },

  shard_spiritualism: {
    id: "shard_spiritualism",
    name: "The Living Shard Faith",
    description: "Belief that each Shard is a living god requiring worship and care.",
    deities: ["shard_spirits"],
    mythology: ["the_sundering_myth", "shard_alignment"],
    practices: [
      "Shard communion rituals",
      "Environmental preservation",
      "Resonance strengthening"
    ],
    holyDays: [
      "Shard Song - when Shard voice is clearest",
      "Resonance Festival - celebrating connection",
      "Healing Ritual - attempting to heal Shard"
    ],
    taboos: [
      "Harming Shard environment",
      "Ignoring Shard's voice",
      "Leaving birth Shard permanently"
    ],
    afterlife: "Soul becomes part of Shard's consciousness"
  },

  knowledge_faith: {
    id: "knowledge_faith",
    name: "The Infinite Library",
    description: "Worship through accumulation and preservation of all knowledge.",
    deities: ["the_word_weaver"],
    mythology: ["memory_restoration", "eternal_return"],
    practices: [
      "Daily reading and writing",
      "Memory preservation",
      "Knowledge sharing"
    ],
    holyDays: [
      "First Word - celebrating language",
      "Burning Prevention - stopping knowledge loss",
      "Story Birth - when new tales emerge"
    ],
    taboos: [
      "Destroying books",
      "Hiding knowledge",
      "Lying in written word"
    ],
    afterlife: "Consciousness becomes living book in eternal library"
  }
};

// Religious functions
export function getDeityWorshippers(deityId: string): string[] {
  const deity = deities[deityId];
  return deity?.worshippers || [];
}

export function getMythBelievers(mythId: string): string[] {
  const myth = myths[mythId];
  return myth?.believedBy || [];
}

export function getProphecyStatus(prophecyId: string): string {
  const prophecy = prophecies[prophecyId];
  return prophecy?.status || "unknown";
}

export function getReligionDeities(religionId: string): Deity[] {
  const religion = religions[religionId];
  if (!religion) return [];
  
  return religion.deities
    .map(deityId => deities[deityId])
    .filter(deity => deity !== undefined);
}

export function getConflictingBeliefs(belief1: string, belief2: string): boolean {
  // Check if beliefs contradict each other
  const conflictPairs = [
    ["void_worship", "the_three_truths"],
    ["eternal_war_cult", "pacifism"],
    ["void_convergence", "shard_alignment"],
    ["maker_abandonment", "dragon_war_myth"]
  ];
  
  return conflictPairs.some(pair => 
    (pair.includes(belief1) && pair.includes(belief2))
  );
}

// The Central Mystery
export const theCentralMystery = {
  name: "The Awakening Amnesia",
  description: "Why does everyone wake with no memory? The question that haunts all existence.",
  theories: [
    {
      name: "Divine Protection",
      description: "The amnesia protects minds from truth too terrible to bear",
      evidence: "Those who remember go mad"
    },
    {
      name: "Cyclic Reset",
      description: "The world resets regularly, wiping memories to allow fresh starts",
      evidence: "Déjà vu and time loops"
    },
    {
      name: "Collective Punishment",
      description: "Punishment for causing the Sundering",
      evidence: "Affects everyone equally"
    },
    {
      name: "Reality Virus",
      description: "A disease that eats memories to sustain itself",
      evidence: "Spreads to all newcomers"
    },
    {
      name: "The Price",
      description: "Payment to Void Mother for surviving Sundering",
      evidence: "Void walkers lose more memories"
    },
    {
      name: "Intentional Design",
      description: "The Makers built this in to prevent stagnation",
      evidence: "Promotes growth and change"
    }
  ],
  implications: [
    "Identity is constantly recreated",
    "History is unreliable",
    "Everyone gets second chances",
    "True self vs. constructed self",
    "Memory as currency gains meaning"
  ],
  questsForTruth: [
    "Find the Lost Witness who claims to remember",
    "Discover Pre-Sundering memory storage",
    "Commune with all Shard consciousnesses",
    "Reach the Void Mother directly",
    "Collect all Sundered God pieces"
  ]
};