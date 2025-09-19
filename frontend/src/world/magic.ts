export interface MagicSystem {
  id: string;
  name: string;
  description: string;
  source: string;
  practitioners: string[];
  requirements: string[];
  limitations: string[];
  spells?: Spell[];
}

export interface Spell {
  name: string;
  level: number;
  description: string;
  cost: string;
  duration: string;
  range: string;
}

export interface ShardResonance {
  shardId: string;
  name: string;
  description: string;
  passiveEffects: string[];
  activeAbilities: ShardAbility[];
  resonanceLevel: number; // 1-5, increases with time spent in Shard
}

export interface ShardAbility {
  name: string;
  description: string;
  requiredLevel: number;
  cost: string;
  cooldown: string;
}

// Core Magic Systems of the Shattered Realms
export const magicSystems: Record<string, MagicSystem> = {
  shard_resonance: {
    id: "shard_resonance",
    name: "Shard Resonance",
    description: "The fundamental magic of the Shattered Realms. Every being is attuned to their birth Shard, gaining powers that grow stronger with time spent there.",
    source: "Connection to one's birth Shard",
    practitioners: ["All sentient beings"],
    requirements: [
      "Must be born or awakened in a Shard",
      "Connection strengthens with time in home Shard",
      "Weakens when away from home Shard"
    ],
    limitations: [
      "Can only be attuned to one Shard at a time",
      "Powers fade in the Void Between",
      "Changing attunement requires ritual death and rebirth"
    ]
  },

  void_walking: {
    id: "void_walking",
    name: "Void Walking",
    description: "The dangerous art of traveling between Shards through the Empty Between. Practitioners risk their sanity and soul.",
    source: "Manipulation of the space between realities",
    practitioners: ["Void Guides", "Mad Navigators", "Lost Souls"],
    requirements: [
      "Mental fortitude to resist void madness",
      "Anchor to prevent getting lost",
      "Knowledge of void paths"
    ],
    limitations: [
      "Each journey risks permanent madness",
      "Can attract void predators",
      "May arrive at wrong destination"
    ],
    spells: [
      {
        name: "Void Step",
        level: 1,
        description: "Short teleport through void space",
        cost: "Minor sanity loss",
        duration: "Instant",
        range: "30 feet"
      },
      {
        name: "Reality Anchor",
        level: 2,
        description: "Create beacon for return journey",
        cost: "Shard crystal",
        duration: "24 hours",
        range: "Touch"
      },
      {
        name: "Void Gate",
        level: 3,
        description: "Open portal between Shards",
        cost: "Major sanity loss, rare materials",
        duration: "10 minutes",
        range: "10 feet"
      }
    ]
  },

  memory_weaving: {
    id: "memory_weaving",
    name: "Memory Weaving",
    description: "Magic that manipulates memories - extracting, storing, trading, and implanting them. The currency of consciousness.",
    source: "Manipulation of consciousness itself",
    practitioners: ["Memory Merchants", "Elven Archivists", "Changelings"],
    requirements: [
      "Physical contact or memory crystal",
      "Willing subject or unconscious target",
      "Understanding of memory structure"
    ],
    limitations: [
      "Removing memories leaves holes",
      "False memories can be detected",
      "Memory overflow causes madness"
    ],
    spells: [
      {
        name: "Memory Extract",
        level: 1,
        description: "Remove a specific memory",
        cost: "Mental fatigue",
        duration: "Permanent",
        range: "Touch"
      },
      {
        name: "Memory Crystal",
        level: 2,
        description: "Store memories in crystal form",
        cost: "Shard crystal, piece of memory",
        duration: "Until broken",
        range: "Self"
      },
      {
        name: "Memory Flood",
        level: 3,
        description: "Overwhelm target with memories",
        cost: "Multiple stored memories",
        duration: "1 minute",
        range: "30 feet"
      }
    ]
  },

  temporal_manipulation: {
    id: "temporal_manipulation",
    name: "Temporal Manipulation",
    description: "Control over time itself, most common in the Everwood and Forgotten Sanctum. Dangerous and unpredictable.",
    source: "Fractures in time caused by the Sundering",
    practitioners: ["Elven Timekeepers", "Paradox Mages", "Warforged Chronologists"],
    requirements: [
      "Understanding of temporal mechanics",
      "Anchor point in present",
      "Resistance to temporal displacement"
    ],
    limitations: [
      "Cannot change major past events",
      "Creates temporal debt",
      "Risk of creating paradoxes"
    ],
    spells: [
      {
        name: "Time Dilation",
        level: 1,
        description: "Speed up or slow down local time",
        cost: "Ages caster slightly",
        duration: "1 hour subjective",
        range: "20 foot radius"
      },
      {
        name: "Temporal Glimpse",
        level: 2,
        description: "See past or future of location",
        cost: "Temporal energy",
        duration: "Instant",
        range: "Touch"
      },
      {
        name: "Chrono Lock",
        level: 3,
        description: "Freeze target in time",
        cost: "Years of caster's life",
        duration: "Up to 1 day",
        range: "60 feet"
      }
    ]
  },

  death_magic: {
    id: "death_magic",
    name: "Death and Decay Magic",
    description: "Power over death, decay, and rebirth. Strongest in the Rotlands and Crimson Fields.",
    source: "The cycle of death and rebirth accelerated by the Sundering",
    practitioners: ["Bog Witches", "Death Priests", "Eternal Warriors"],
    requirements: [
      "Acceptance of death",
      "Connection to decay cycle",
      "Sacrifice of life force"
    ],
    limitations: [
      "Corrupts the user over time",
      "Cannot create true life",
      "Death always demands payment"
    ],
    spells: [
      {
        name: "Decay Touch",
        level: 1,
        description: "Rapidly age organic matter",
        cost: "Life force",
        duration: "Instant",
        range: "Touch"
      },
      {
        name: "Death Sight",
        level: 2,
        description: "See how things will die",
        cost: "Emotional toll",
        duration: "10 minutes",
        range: "Sight"
      },
      {
        name: "Resurrection Circle",
        level: 3,
        description: "Return dead to twisted life",
        cost: "Piece of caster's soul",
        duration: "Until destroyed",
        range: "10 foot circle"
      }
    ]
  },

  word_weaving: {
    id: "word_weaving",
    name: "Word Weaving",
    description: "Magic where words have literal power to reshape reality. Native to the Athenaeum.",
    source: "The living language of creation",
    practitioners: ["Librarians", "Word Mages", "Story Weavers"],
    requirements: [
      "Knowledge of true names",
      "Understanding of linguistic structure",
      "Access to written medium"
    ],
    limitations: [
      "Words once spoken cannot be unsaid",
      "Requires precise pronunciation",
      "Written words are more powerful but permanent"
    ],
    spells: [
      {
        name: "Word of Command",
        level: 1,
        description: "Single word compulsion",
        cost: "Voice strain",
        duration: "1 action",
        range: "60 feet"
      },
      {
        name: "Rewrite Reality",
        level: 2,
        description: "Change one detail of reality",
        cost: "Permanent voice change",
        duration: "Permanent",
        range: "Line of sight"
      },
      {
        name: "The Final Word",
        level: 3,
        description: "Erase something from existence",
        cost: "Lose ability to say erased word",
        duration: "Permanent",
        range: "Must know true name"
      }
    ]
  },

  pact_magic: {
    id: "pact_magic",
    name: "Pact Magic",
    description: "Power gained through bargains with entities from beyond the Shards or powerful beings within them.",
    source: "Contracts with otherworldly entities",
    practitioners: ["Tieflings", "Warlocks", "Desperate Souls"],
    requirements: [
      "Entity willing to make pact",
      "Payment or service promised",
      "Soul as collateral"
    ],
    limitations: [
      "Bound by contract terms",
      "Power can be revoked",
      "Payment always comes due"
    ],
    spells: [
      {
        name: "Minor Boon",
        level: 1,
        description: "Small favor from patron",
        cost: "Minor service",
        duration: "Varies",
        range: "Self"
      },
      {
        name: "Patron's Gift",
        level: 2,
        description: "Temporary powerful ability",
        cost: "Major service or sacrifice",
        duration: "1 day",
        range: "Self"
      },
      {
        name: "Soul Bargain",
        level: 3,
        description: "Trade soul for major power",
        cost: "Your eternal soul",
        duration: "Lifetime",
        range: "Self"
      }
    ]
  },

  techno_magic: {
    id: "techno_magic",
    name: "Techno-Magic",
    description: "Fusion of ancient technology and magic, primarily found in the Forgotten Sanctum.",
    source: "Pre-Sundering magitech devices",
    practitioners: ["Warforged", "Gnome Inventors", "Archaeo-technicians"],
    requirements: [
      "Understanding of both magic and technology",
      "Access to pre-Sundering artifacts",
      "Power source (Shard crystals)"
    ],
    limitations: [
      "Devices can malfunction catastrophically",
      "Limited by available technology",
      "Power consumption is massive"
    ],
    spells: [
      {
        name: "Device Activation",
        level: 1,
        description: "Activate dormant technology",
        cost: "Shard crystal charge",
        duration: "While powered",
        range: "Touch"
      },
      {
        name: "Techno Merge",
        level: 2,
        description: "Fuse magic and machine",
        cost: "Permanent fusion",
        duration: "Permanent",
        range: "Touch"
      },
      {
        name: "Reality Engine",
        level: 3,
        description: "Create localized reality bubble",
        cost: "Multiple power cores",
        duration: "While maintained",
        range: "100 foot radius"
      }
    ]
  }
};

// Shard Resonance Powers by Shard
export const shardResonances: Record<string, ShardResonance> = {
  caverndeep: {
    shardId: "caverndeep",
    name: "Deep Resonance",
    description: "Attunement to the darkness and stone of the underground realm.",
    passiveEffects: [
      "Enhanced darkvision (see in complete darkness)",
      "Sense vibrations through stone",
      "Resistance to cave-ins and crushing",
      "Instinctively know depth underground"
    ],
    activeAbilities: [
      {
        name: "Shadow Meld",
        description: "Become one with shadows, gaining invisibility in darkness",
        requiredLevel: 1,
        cost: "Mental focus",
        cooldown: "1 hour"
      },
      {
        name: "Stone Shape",
        description: "Mold stone like clay for 10 minutes",
        requiredLevel: 3,
        cost: "Physical exhaustion",
        cooldown: "1 day"
      },
      {
        name: "Deep Calling",
        description: "Summon creatures from the depths",
        requiredLevel: 5,
        cost: "Blood sacrifice",
        cooldown: "1 week"
      }
    ],
    resonanceLevel: 1
  },

  everwood: {
    shardId: "everwood",
    name: "Forest Resonance",
    description: "Connection to the eternal forest and its temporal mysteries.",
    passiveEffects: [
      "Speak with plants and trees",
      "Age slower (1 year per 10)",
      "Never get lost in forests",
      "Sense time distortions"
    ],
    activeAbilities: [
      {
        name: "Tree Stride",
        description: "Teleport between trees",
        requiredLevel: 1,
        cost: "None",
        cooldown: "10 minutes"
      },
      {
        name: "Temporal Skip",
        description: "Skip forward in time up to 1 hour",
        requiredLevel: 3,
        cost: "Age 1 day",
        cooldown: "1 day"
      },
      {
        name: "Forest Avatar",
        description: "Become a living tree temporarily",
        requiredLevel: 5,
        cost: "Rooted in place",
        cooldown: "1 week"
      }
    ],
    resonanceLevel: 1
  },

  driftlands: {
    shardId: "driftlands",
    name: "Sky Resonance",
    description: "Mastery over gravity and the spaces between.",
    passiveEffects: [
      "Perfect balance, never fall",
      "Feather fall when dropping",
      "Sense air currents and weather",
      "Merchant's intuition for value"
    ],
    activeAbilities: [
      {
        name: "Gravity Shift",
        description: "Personal gravity redirection",
        requiredLevel: 1,
        cost: "Mild vertigo",
        cooldown: "30 minutes"
      },
      {
        name: "Sky Walk",
        description: "Walk on air for 10 minutes",
        requiredLevel: 3,
        cost: "Exhaustion",
        cooldown: "6 hours"
      },
      {
        name: "Island Jump",
        description: "Teleport between floating islands",
        requiredLevel: 5,
        cost: "24 hour weakness",
        cooldown: "3 days"
      }
    ],
    resonanceLevel: 1
  },

  scorched_expanse: {
    shardId: "scorched_expanse",
    name: "Desert Resonance",
    description: "Power over fire, glass, and prophetic visions.",
    passiveEffects: [
      "Immunity to heat exhaustion",
      "See mirages as reality",
      "Walk on sand without sinking",
      "Prophetic dreams"
    ],
    activeAbilities: [
      {
        name: "Sand Form",
        description: "Become living sand briefly",
        requiredLevel: 1,
        cost: "Dehydration",
        cooldown: "2 hours"
      },
      {
        name: "Glass Shield",
        description: "Create shield of hardened glass",
        requiredLevel: 3,
        cost: "Blood turns to glass briefly",
        cooldown: "1 day"
      },
      {
        name: "Prophecy Storm",
        description: "Summon vision-bearing sandstorm",
        requiredLevel: 5,
        cost: "Lose random memory",
        cooldown: "1 month"
      }
    ],
    resonanceLevel: 1
  },

  endless_fleet: {
    shardId: "endless_fleet",
    name: "Ocean Resonance",
    description: "Communion with the eternal sea and its mysteries.",
    passiveEffects: [
      "Breathe underwater",
      "Never seasick",
      "Sense ocean currents",
      "Communicate with sea life"
    ],
    activeAbilities: [
      {
        name: "Water Walk",
        description: "Walk on water surface",
        requiredLevel: 1,
        cost: "None",
        cooldown: "Always active"
      },
      {
        name: "Current Ride",
        description: "Travel instantly via ocean currents",
        requiredLevel: 3,
        cost: "Temporary gills only",
        cooldown: "12 hours"
      },
      {
        name: "Kraken Call",
        description: "Summon tentacles from any water",
        requiredLevel: 5,
        cost: "Offering to the deep",
        cooldown: "1 week"
      }
    ],
    resonanceLevel: 1
  },

  frozen_peaks: {
    shardId: "frozen_peaks",
    name: "Peak Resonance",
    description: "Control over ice, gravity, and frozen time.",
    passiveEffects: [
      "Immunity to cold",
      "Walk on ice without slipping",
      "Sense gravity shifts",
      "See memories in ice"
    ],
    activeAbilities: [
      {
        name: "Ice Armor",
        description: "Coat self in protective ice",
        requiredLevel: 1,
        cost: "Body temperature drops",
        cooldown: "1 hour"
      },
      {
        name: "Gravity Reversal",
        description: "Reverse gravity in 30ft radius",
        requiredLevel: 3,
        cost: "Severe disorientation",
        cooldown: "1 day"
      },
      {
        name: "Frozen Moment",
        description: "Freeze time for everyone but you",
        requiredLevel: 5,
        cost: "Age 1 year",
        cooldown: "1 month"
      }
    ],
    resonanceLevel: 1
  },

  rotlands: {
    shardId: "rotlands",
    name: "Bog Resonance",
    description: "Mastery of decay, renewal, and the swamp's consciousness.",
    passiveEffects: [
      "Immune to disease and poison",
      "Sense death within 1 mile",
      "Accelerated healing in swamps",
      "Speak with bog consciousness"
    ],
    activeAbilities: [
      {
        name: "Decay Aura",
        description: "Rot organic matter around you",
        requiredLevel: 1,
        cost: "Hunger increases",
        cooldown: "30 minutes"
      },
      {
        name: "Swamp Revival",
        description: "Resurrect recently dead as bog servant",
        requiredLevel: 3,
        cost: "Part of your life force",
        cooldown: "3 days"
      },
      {
        name: "Bog Unity",
        description: "Merge with swamp consciousness",
        requiredLevel: 5,
        cost: "Lose individuality temporarily",
        cooldown: "1 month"
      }
    ],
    resonanceLevel: 1
  },

  forgotten_sanctum: {
    shardId: "forgotten_sanctum",
    name: "Paradox Resonance",
    description: "Understanding of broken time and impossible spaces.",
    passiveEffects: [
      "See multiple timelines",
      "Immune to paradoxes",
      "Walk through walls occasionally",
      "Technology responds to you"
    ],
    activeAbilities: [
      {
        name: "Phase Shift",
        description: "Exist in two places at once",
        requiredLevel: 1,
        cost: "Split consciousness",
        cooldown: "2 hours"
      },
      {
        name: "Paradox Clone",
        description: "Create temporal duplicate",
        requiredLevel: 3,
        cost: "Shared life force",
        cooldown: "1 week"
      },
      {
        name: "Reality Rewrite",
        description: "Change one historical fact",
        requiredLevel: 5,
        cost: "Forget something important",
        cooldown: "Once per lifetime"
      }
    ],
    resonanceLevel: 1
  },

  chainlands: {
    shardId: "chainlands",
    name: "Prison Resonance",
    description: "Power over bonds, freedom, and confinement.",
    passiveEffects: [
      "Cannot be restrained",
      "Sense hidden exits",
      "Pick locks mentally",
      "Know when being watched"
    ],
    activeAbilities: [
      {
        name: "Chain Control",
        description: "Animate and control chains",
        requiredLevel: 1,
        cost: "Metal taste in mouth",
        cooldown: "30 minutes"
      },
      {
        name: "Freedom Walk",
        description: "Phase through barriers",
        requiredLevel: 3,
        cost: "Claustrophobia for 1 day",
        cooldown: "3 days"
      },
      {
        name: "Liberation Aura",
        description: "Free all prisoners in 1 mile",
        requiredLevel: 5,
        cost: "Become wanted criminal",
        cooldown: "Once only"
      }
    ],
    resonanceLevel: 1
  },

  crimson_fields: {
    shardId: "crimson_fields",
    name: "Battle Resonance",
    description: "Eternal warrior's connection to endless war.",
    passiveEffects: [
      "Sense combat within 1 mile",
      "Weapons never break",
      "Heal faster from battle wounds",
      "Cannot truly die in battle"
    ],
    activeAbilities: [
      {
        name: "Battle Fury",
        description: "Double strength and speed",
        requiredLevel: 1,
        cost: "Exhaustion after",
        cooldown: "After each battle"
      },
      {
        name: "Blood Weapon",
        description: "Form weapons from spilled blood",
        requiredLevel: 3,
        cost: "Your own blood",
        cooldown: "1 day"
      },
      {
        name: "Eternal Champion",
        description: "Cannot be killed for 1 hour",
        requiredLevel: 5,
        cost: "Die immediately after",
        cooldown: "Once, then resurrect"
      }
    ],
    resonanceLevel: 1
  },

  athenaeum: {
    shardId: "athenaeum",
    name: "Knowledge Resonance",
    description: "Connection to infinite knowledge and living words.",
    passiveEffects: [
      "Speed read any language",
      "Perfect memory",
      "Books open to useful pages",
      "Written words glow with meaning"
    ],
    activeAbilities: [
      {
        name: "Book Portal",
        description: "Enter and travel through books",
        requiredLevel: 1,
        cost: "Leave memory in book",
        cooldown: "1 hour"
      },
      {
        name: "Living Story",
        description: "Make written fiction temporarily real",
        requiredLevel: 3,
        cost: "Story affects you too",
        cooldown: "3 days"
      },
      {
        name: "Word of Unmaking",
        description: "Erase concept from reality",
        requiredLevel: 5,
        cost: "Forget the word forever",
        cooldown: "Once per word"
      }
    ],
    resonanceLevel: 1
  }
};

// The Awakening Amnesia
export const awakeningAmnesia = {
  name: "The Awakening Amnesia",
  description: "The mysterious condition affecting all beings in the Shattered Realms, causing them to wake with no memories.",
  theories: [
    "The world itself is trying to forget the Sundering",
    "A protective mechanism to prevent madness from truth",
    "Payment extracted by the Void Mother for survival",
    "Side effect of reality constantly rewriting itself",
    "The Makers' final gift to allow fresh starts"
  ],
  effects: [
    "Complete memory loss upon awakening",
    "Skills and abilities remain but context is lost",
    "Languages known but origins forgotten",
    "Emotional connections severed",
    "Past lives completely erased"
  ],
  exceptions: [
    "Elves sometimes retain fragments",
    "Warforged have corrupted data-memories",
    "Books in Athenaeum record some histories",
    "Ice in Frozen Peaks preserves glimpses",
    "The Lost Witness claims full memory"
  ],
  cure: "Unknown - many have tried, all have failed or forgotten trying"
};

// Function to calculate resonance bonus
export function getResonanceBonus(shardId: string, level: number): Record<string, any> {
  const resonance = shardResonances[shardId];
  if (!resonance) return {};
  
  const bonuses: Record<string, any> = {
    passiveEffects: resonance.passiveEffects.slice(0, Math.min(level, 4)),
    availableAbilities: resonance.activeAbilities.filter(a => a.requiredLevel <= level)
  };
  
  return bonuses;
}

// Function to check if spell can be cast
export function canCastSpell(spell: Spell, casterLevel: number): boolean {
  return casterLevel >= spell.level;
}

// Function to get compatible magic systems for a race
export function getRaceMagicAffinity(raceId: string): string[] {
  const affinities: Record<string, string[]> = {
    elf: ["temporal_manipulation", "memory_weaving", "word_weaving"],
    dwarf: ["techno_magic", "shard_resonance"],
    dragonborn: ["shard_resonance", "pact_magic"],
    orc: ["death_magic", "shard_resonance"],
    goblin: ["techno_magic", "void_walking"],
    human: ["all"], // Humans can learn any magic
    halfling: ["shard_resonance", "memory_weaving"],
    tiefling: ["pact_magic", "death_magic"],
    half_orc: ["death_magic", "shard_resonance"],
    warforged: ["techno_magic", "temporal_manipulation"],
    changeling: ["memory_weaving", "void_walking"],
    merfolk: ["shard_resonance", "word_weaving"],
    lizardfolk: ["death_magic", "shard_resonance"],
    gnome: ["techno_magic", "temporal_manipulation"],
    troll: ["death_magic", "shard_resonance"],
    kobold: ["techno_magic", "pact_magic"],
    goliath: ["shard_resonance"],
    yeti: ["temporal_manipulation", "memory_weaving"],
    bullywug: ["death_magic", "shard_resonance"],
    triton: ["word_weaving", "shard_resonance"],
    witch_kin: ["death_magic", "pact_magic", "word_weaving"]
  };
  
  return affinities[raceId] || ["shard_resonance"];
}