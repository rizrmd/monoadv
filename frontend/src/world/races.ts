export interface Race {
  id: string;
  name: string;
  category: "old" | "adapted" | "new";
  description: string;
  history: string;
  physicalTraits: string[];
  culturalTraits: string[];
  commonShards: string[];
  statBonuses: Record<string, number>;
  specialAbilities: string[];
  weaknesses: string[];
  alignment: string;
  lifespan: string;
}

export const races: Record<string, Race> = {
  // Old Races (Pre-Sundering)
  elf: {
    id: "elf",
    name: "Elf",
    category: "old",
    description: "Immortal witnesses who remember the unified world before the Sundering.",
    history: "The elves were the record-keepers of the old world. When the Sundering shattered reality, their immortal nature allowed them to retain memories others lost. They now struggle with the burden of remembering a world that no longer exists.",
    physicalTraits: [
      "Pointed ears and angular features",
      "Heights ranging from 5'6\" to 6'2\"",
      "Eyes that shimmer with ancient knowledge",
      "Hair that changes color with the seasons"
    ],
    culturalTraits: [
      "Value knowledge and memory above all",
      "Practice temporal meditation",
      "Maintain libraries of the old world",
      "Speak in references others don't understand"
    ],
    commonShards: ["everwood", "athenaeum", "forgotten_sanctum"],
    statBonuses: { int: 2, charm: 1, agi: 1 },
    specialAbilities: [
      "Immortal: Do not age naturally",
      "Memory Keeper: Can access racial memories",
      "Time Sense: Detect temporal anomalies",
      "Trance: Don't need sleep, meditate instead"
    ],
    weaknesses: [
      "Burdened by memories of lost world",
      "Vulnerable to time-based attacks",
      "Cannot forget traumatic experiences"
    ],
    alignment: "Neutral, tending toward preservation",
    lifespan: "Immortal unless killed"
  },

  dwarf: {
    id: "dwarf",
    name: "Dwarf",
    category: "old",
    description: "Keepers of the Earth-Forge, desperately trying to reunite the Shattered Realms.",
    history: "The dwarves believe they failed in their duty as worldsmiths when the Sundering occurred. Their entire culture now revolves around forging the tools and bridges needed to reunite the Shards.",
    physicalTraits: [
      "Stocky builds, 4' to 4'6\" tall",
      "Thick beards (even the women)",
      "Stone-gray eyes that see in darkness",
      "Hands scarred from forge work"
    ],
    culturalTraits: [
      "Obsessed with reunification",
      "Master craftsmen and engineers",
      "Keep detailed geological records",
      "Believe in redemption through creation"
    ],
    commonShards: ["frozen_peaks", "driftlands", "crimson_fields"],
    statBonuses: { str: 2, int: 1, luck: -1 },
    specialAbilities: [
      "Darkvision: See in complete darkness",
      "Forge Mastery: +2 to all crafting",
      "Stone Sense: Detect structural weaknesses",
      "Shard Resonance: Feel connections between Shards"
    ],
    weaknesses: [
      "Guilt over the Sundering",
      "Stubborn to a fault",
      "Fear of open skies"
    ],
    alignment: "Lawful, focused on restoration",
    lifespan: "200-250 years"
  },

  dragonborn: {
    id: "dragonborn",
    name: "Dragonborn",
    category: "old",
    description: "Dragons cursed to walk as mortals after causing the Sundering.",
    history: "Once mighty dragons whose greed and war shattered the world. As punishment or consequence, they were transformed into humanoid forms, retaining only echoes of their former power.",
    physicalTraits: [
      "6' to 7' tall with draconic features",
      "Scales instead of skin",
      "Breath weapon organ in throat",
      "Vestigial wings (cannot fly)"
    ],
    culturalTraits: [
      "Struggle with lost glory",
      "Form clans based on scale color",
      "Seek redemption or revenge",
      "Hoard knowledge instead of gold"
    ],
    commonShards: ["scorched_expanse", "crimson_fields", "frozen_peaks"],
    statBonuses: { str: 2, int: 1, charm: 1 },
    specialAbilities: [
      "Breath Weapon: Elemental breath attack",
      "Dragon Scales: Natural armor",
      "Draconic Memory: Remember the old world",
      "Elemental Resistance: Based on heritage"
    ],
    weaknesses: [
      "Pride leads to downfall",
      "Haunted by what they lost",
      "Vulnerable to dragon-slaying weapons"
    ],
    alignment: "Varies by individual struggle",
    lifespan: "80-120 years (shortened from immortal)"
  },

  // Adapted Races (Changed by the Sundering)
  orc: {
    id: "orc",
    name: "Orc",
    category: "adapted",
    description: "Once surface dwellers, adapted to underground life in the Caverndeep.",
    history: "The orcs were driven underground during the Sundering. Generations in darkness have made them stronger but also more savage. They now thrive in the caves they once feared.",
    physicalTraits: [
      "6' to 6'6\" with muscular builds",
      "Enlarged eyes for darkness",
      "Pronounced tusks",
      "Skin tones from gray to green"
    ],
    culturalTraits: [
      "Tribal structure based on strength",
      "Crystal mining expertise",
      "Worship the darkness",
      "Value martial prowess"
    ],
    commonShards: ["caverndeep", "crimson_fields", "chainlands"],
    statBonuses: { str: 3, agi: 1, int: -1 },
    specialAbilities: [
      "Cave Adapted: Enhanced darkvision",
      "Brutal Strength: +2 damage in melee",
      "Survivor: Resistance to poison and disease",
      "Battle Fury: Gain strength when wounded"
    ],
    weaknesses: [
      "Sunlight sensitivity",
      "Prone to rage",
      "Poor diplomatic skills"
    ],
    alignment: "Chaotic, survival-focused",
    lifespan: "40-60 years"
  },

  goblin: {
    id: "goblin",
    name: "Goblin",
    category: "adapted",
    description: "Small, clever survivors who thrive in the spaces between.",
    history: "Goblins survived the Sundering through cunning and adaptability. They've spread to every Shard, living in the margins and forgotten places.",
    physicalTraits: [
      "3' to 4' tall",
      "Large ears and eyes",
      "Sharp teeth and claws",
      "Green to yellow skin"
    ],
    culturalTraits: [
      "Opportunistic scavengers",
      "Complex social hierarchies",
      "Master trap-makers",
      "Find value in discarded things"
    ],
    commonShards: ["caverndeep", "rotlands", "chainlands"],
    statBonuses: { agi: 3, luck: 1, str: -1 },
    specialAbilities: [
      "Small Size: Fit through tight spaces",
      "Nimble Escape: Bonus to dodging",
      "Scavenger: Find useful items anywhere",
      "Pack Tactics: Stronger in groups"
    ],
    weaknesses: [
      "Physically weak alone",
      "Cowardly without numbers",
      "Greedy and untrustworthy"
    ],
    alignment: "Chaotic neutral",
    lifespan: "40-50 years"
  },

  human: {
    id: "human",
    name: "Human",
    category: "adapted",
    description: "The most adaptable race, found in every Shard with variations.",
    history: "Humans survived the Sundering through sheer adaptability. They've spread to every Shard, changing and evolving to match their environments.",
    physicalTraits: [
      "5' to 6'6\" with varied builds",
      "Diverse skin, hair, and eye colors",
      "Adapt to local environment",
      "No inherent magical features"
    ],
    culturalTraits: [
      "Incredibly diverse cultures",
      "Short lives drive ambition",
      "Form complex societies",
      "Masters of adaptation"
    ],
    commonShards: ["all"],
    statBonuses: { all: 1 }, // +1 to all stats
    specialAbilities: [
      "Adaptable: Extra skill point",
      "Ambitious: Learn skills faster",
      "Diverse: Can blend into any culture",
      "Determined: Advantage on willpower"
    ],
    weaknesses: [
      "Short lifespan limits learning",
      "No natural defenses",
      "Prone to internal conflicts"
    ],
    alignment: "Any",
    lifespan: "60-80 years"
  },

  halfling: {
    id: "halfling",
    name: "Halfling",
    category: "adapted",
    description: "Small folk who found peace in the chaos of the Sundering.",
    history: "Halflings embraced the Sundering as a chance for new adventures. Their optimism and community bonds helped them thrive where others struggled.",
    physicalTraits: [
      "3' to 4' tall",
      "Nimble and quick",
      "Large, hairy feet",
      "Round, friendly faces"
    ],
    culturalTraits: [
      "Strong community bonds",
      "Love of comfort and food",
      "Natural diplomats",
      "Surprisingly brave when needed"
    ],
    commonShards: ["everwood", "driftlands", "athenaeum"],
    statBonuses: { agi: 2, luck: 2, str: -1 },
    specialAbilities: [
      "Lucky: Reroll critical failures",
      "Brave: Resistance to fear",
      "Nimble: Bonus to stealth",
      "Community: Gain strength from allies"
    ],
    weaknesses: [
      "Physically small and weak",
      "Comfort-loving",
      "Trusting to a fault"
    ],
    alignment: "Good-natured and lawful",
    lifespan: "100-120 years"
  },

  tiefling: {
    id: "tiefling",
    name: "Tiefling",
    category: "adapted",
    description: "Humans touched by infernal powers during the Sundering.",
    history: "When reality broke, some humans made pacts with infernal beings to survive. Their descendants bear the marks of these deals.",
    physicalTraits: [
      "5'6\" to 6' tall",
      "Horns and tails",
      "Red, purple, or blue skin",
      "Solid colored eyes"
    ],
    culturalTraits: [
      "Struggle with dark heritage",
      "Form tight-knit communities",
      "Masters of pact magic",
      "Often face discrimination"
    ],
    commonShards: ["scorched_expanse", "chainlands", "athenaeum"],
    statBonuses: { int: 2, charm: 2, luck: -1 },
    specialAbilities: [
      "Infernal Heritage: Fire resistance",
      "Dark Vision: See in magical darkness",
      "Pact Magic: Natural spellcasting",
      "Persuasive: Bonus to charm/intimidate"
    ],
    weaknesses: [
      "Vulnerable to holy magic",
      "Distrusted by many",
      "Tempted by dark powers"
    ],
    alignment: "Tends toward chaos",
    lifespan: "90-110 years"
  },

  half_orc: {
    id: "half-orc",
    name: "Half-Orc",
    category: "adapted",
    description: "Children of two worlds, belonging fully to neither.",
    history: "Born from unions between orcs and humans, half-orcs embody the strength of orcs with human adaptability.",
    physicalTraits: [
      "5'6\" to 6'6\" tall",
      "Muscular builds",
      "Small tusks",
      "Grayish-green skin"
    ],
    culturalTraits: [
      "Struggle for acceptance",
      "Value personal strength",
      "Often become adventurers",
      "Bridge two cultures"
    ],
    commonShards: ["driftlands", "crimson_fields", "chainlands"],
    statBonuses: { str: 2, agi: 1 },
    specialAbilities: [
      "Hybrid Vigor: Enhanced endurance",
      "Relentless: Keep fighting when wounded",
      "Intimidating: Natural intimidation",
      "Dual Heritage: Accepted by both cultures"
    ],
    weaknesses: [
      "Identity struggles",
      "Neither fully accepted",
      "Prone to isolation"
    ],
    alignment: "Varies widely",
    lifespan: "60-75 years"
  },

  // New Peoples (Born from the Shards)
  warforged: {
    id: "warforged",
    name: "Warforged",
    category: "new",
    description: "Ancient guardians awakened by the Sundering's chaos.",
    history: "Mechanical beings created by the old world, the Warforged awakened when the Sundering's energy gave them true consciousness.",
    physicalTraits: [
      "6' to 7' tall",
      "Bodies of metal and stone",
      "Glowing power cores",
      "No need for food or air"
    ],
    culturalTraits: [
      "Seek purpose after awakening",
      "Form logical societies",
      "Value efficiency",
      "Question nature of consciousness"
    ],
    commonShards: ["forgotten_sanctum", "driftlands"],
    statBonuses: { str: 2, int: 2, charm: -2 },
    specialAbilities: [
      "Constructed: Immune to poison/disease",
      "Integrated Armor: Natural AC bonus",
      "Sleepless: Don't need rest",
      "Repair: Can fix themselves"
    ],
    weaknesses: [
      "Vulnerable to lightning",
      "Cannot be healed magically",
      "Struggle with emotions"
    ],
    alignment: "Lawful neutral",
    lifespan: "Unknown (potentially immortal)"
  },

  changeling: {
    id: "changeling",
    name: "Changeling",
    category: "new",
    description: "Humans touched by chaos magic, able to shift forms.",
    history: "When reality fractured, some humans were caught in the chaos storms. They survived but were forever changed, gaining the ability to alter their appearance.",
    physicalTraits: [
      "Default: pale, featureless",
      "Can mimic any humanoid",
      "Silver eyes in true form",
      "Slightly translucent skin"
    ],
    culturalTraits: [
      "Question identity constantly",
      "Form secret societies",
      "Value personal freedom",
      "Natural spies and actors"
    ],
    commonShards: ["forgotten_sanctum", "driftlands"],
    statBonuses: { charm: 3, agi: 1 },
    specialAbilities: [
      "Shapechanger: Alter appearance at will",
      "Mimic: Copy voices and mannerisms",
      "Persona: Create false identities",
      "Detect Thoughts: Sense surface emotions"
    ],
    weaknesses: [
      "Identity crisis common",
      "True form is fragile",
      "Iron burns their skin"
    ],
    alignment: "Chaotic neutral",
    lifespan: "70-90 years"
  },

  merfolk: {
    id: "merfolk",
    name: "Merfolk",
    category: "new",
    description: "Evolved from drowning survivors of the Sundering floods.",
    history: "When parts of the world sank during the Sundering, some survivors adapted rather than died. The ocean itself changed them.",
    physicalTraits: [
      "5' to 6' tall",
      "Scaled skin in blues/greens",
      "Webbed fingers and gills",
      "Can breathe air and water"
    ],
    culturalTraits: [
      "Dual society (surface and deep)",
      "Sing history in whale-song",
      "Trade in pearls and salvage",
      "Worship the tides"
    ],
    commonShards: ["endless_fleet"],
    statBonuses: { agi: 2, int: 1, charm: 1 },
    specialAbilities: [
      "Amphibious: Breathe air and water",
      "Swim Speed: Move faster in water",
      "Echo Location: Navigate in darkness",
      "Pressure Resistant: Survive any depth"
    ],
    weaknesses: [
      "Dry out in deserts",
      "Slow on land",
      "Vulnerable to electricity"
    ],
    alignment: "Neutral, tide-focused",
    lifespan: "150-200 years"
  },

  lizardfolk: {
    id: "lizardfolk",
    name: "Lizardfolk",
    category: "new",
    description: "Reptilian people adapted to extreme environments.",
    history: "The Sundering awakened dormant reptilian DNA in some populations, creating a new species that thrives in hostile environments.",
    physicalTraits: [
      "6' to 7' tall",
      "Scaled hide",
      "Long tails for balance",
      "Sharp teeth and claws"
    ],
    culturalTraits: [
      "Pragmatic and survival-focused",
      "Waste nothing",
      "Speak in scent as well as sound",
      "Build on ancient instincts"
    ],
    commonShards: ["scorched_expanse", "rotlands"],
    statBonuses: { str: 2, agi: 1, int: -1 },
    specialAbilities: [
      "Natural Armor: Scaled hide",
      "Bite Attack: Natural weapon",
      "Cold Blooded: Resist extreme temperatures",
      "Regeneration: Regrow lost limbs slowly"
    ],
    weaknesses: [
      "Sluggish in cold",
      "Primitive mindset",
      "Cannot wear normal armor"
    ],
    alignment: "Neutral, survival-oriented",
    lifespan: "50-70 years"
  },

  gnome: {
    id: "gnome",
    name: "Gnome",
    category: "new",
    description: "Tiny engineers born from the fusion of nature and machinery.",
    history: "Created when magical forests merged with ancient machinery during the Sundering. Gnomes embody the fusion of nature and technology.",
    physicalTraits: [
      "3' to 3'6\" tall",
      "Wild, colorful hair",
      "Large eyes and ears",
      "Nimble fingers"
    ],
    culturalTraits: [
      "Obsessed with innovation",
      "See magic and tech as one",
      "Constantly tinkering",
      "Form inventor guilds"
    ],
    commonShards: ["everwood", "athenaeum"],
    statBonuses: { int: 3, agi: 1, str: -2 },
    specialAbilities: [
      "Inventor: Create unique items",
      "Small Size: Fit anywhere",
      "Keen Senses: Notice details",
      "Tech-Magic: Blend magic and machinery"
    ],
    weaknesses: [
      "Physically weak",
      "Obsessive personalities",
      "Inventions often backfire"
    ],
    alignment: "Chaotic good",
    lifespan: "300-400 years"
  },

  troll: {
    id: "troll",
    name: "Troll",
    category: "new",
    description: "Massive regenerating beings born from the Sundering's life energy.",
    history: "When the Sundering released raw life force, it created the trolls - beings of pure regenerative vitality that cannot truly die.",
    physicalTraits: [
      "8' to 10' tall",
      "Rubbery, regenerating skin",
      "Long arms with claws",
      "Multiple hearts"
    ],
    culturalTraits: [
      "Fear only fire and acid",
      "Speak slowly but think deeply",
      "Value resilience",
      "Protect their regeneration secret"
    ],
    commonShards: ["caverndeep", "rotlands"],
    statBonuses: { str: 3, int: -1, luck: 1 },
    specialAbilities: [
      "Regeneration: Heal rapidly",
      "Multiple Organs: Hard to kill",
      "Reach: Long arms",
      "Keen Smell: Track by scent"
    ],
    weaknesses: [
      "Fire stops regeneration",
      "Acid stops regeneration",
      "Slow moving and thinking"
    ],
    alignment: "Neutral hungry",
    lifespan: "Unknown (regenerate age)"
  },

  kobold: {
    id: "kobold",
    name: "Kobold",
    category: "new",
    description: "Small draconic beings claiming descent from dragons.",
    history: "When the dragons fell, their spilled blood mixed with cave minerals to birth the kobolds. They see themselves as dragons' true heirs.",
    physicalTraits: [
      "2'6\" to 3'6\" tall",
      "Small scales and tails",
      "Dragon-like snouts",
      "Pack hunters"
    ],
    culturalTraits: [
      "Worship dragonborn",
      "Master trap-makers",
      "Mine for 'dragon eggs'",
      "Strength in numbers"
    ],
    commonShards: ["caverndeep"],
    statBonuses: { agi: 2, luck: 2, str: -2 },
    specialAbilities: [
      "Pack Tactics: Stronger together",
      "Trap Sense: Detect and set traps",
      "Darkvision: See in darkness",
      "Dragon Heritage: Minor breath weapon"
    ],
    weaknesses: [
      "Cowardly alone",
      "Sunlight sensitive",
      "Fragile bodies"
    ],
    alignment: "Lawful evil (pack-focused)",
    lifespan: "80-120 years"
  },

  goliath: {
    id: "goliath",
    name: "Goliath",
    category: "new",
    description: "Mountain giants who grew from the Peaks' inverted gravity.",
    history: "Humans trapped in the Frozen Peaks during the Sundering grew massive to survive the gravity storms, becoming a new species.",
    physicalTraits: [
      "7' to 8' tall",
      "Stone-like skin patches",
      "Adapted to thin air",
      "Natural climbing ability"
    ],
    culturalTraits: [
      "Value personal achievement",
      "Keep score of everything",
      "Natural athletes",
      "Live by strict codes"
    ],
    commonShards: ["frozen_peaks"],
    statBonuses: { str: 3, agi: 1, charm: -1 },
    specialAbilities: [
      "Stone's Endurance: Damage resistance",
      "Mountain Born: Altitude immunity",
      "Powerful Build: Count as larger",
      "Gravity Sense: Feel gravity changes"
    ],
    weaknesses: [
      "Too large for many spaces",
      "Need more food/resources",
      "Pride prevents retreat"
    ],
    alignment: "Lawful neutral",
    lifespan: "70-90 years"
  },

  yeti: {
    id: "yeti",
    name: "Yeti",
    category: "new",
    description: "Mystical ice beings born from frozen memories.",
    history: "When ice containing pre-Sundering memories gained consciousness, the Yeti emerged as living archives of the past.",
    physicalTraits: [
      "8' to 9' tall",
      "White fur over blue skin",
      "Ice forms in their footsteps",
      "Eyes like frozen pools"
    ],
    culturalTraits: [
      "Speak in frozen whispers",
      "Guard memory glaciers",
      "Solitary and wise",
      "Know secrets of the past"
    ],
    commonShards: ["frozen_peaks"],
    statBonuses: { str: 2, int: 2, agi: -1 },
    specialAbilities: [
      "Ice Walk: Never slip on ice",
      "Cold Immunity: Immune to cold",
      "Memory Sight: See past events",
      "Frozen Breath: Ice breath weapon"
    ],
    weaknesses: [
      "Fire vulnerability",
      "Cannot survive heat",
      "Bound to mountain peaks"
    ],
    alignment: "True neutral",
    lifespan: "200-300 years"
  },

  bullywug: {
    id: "bullywug",
    name: "Bullywug",
    category: "new",
    description: "Frog-people born from the Rotlands' life-death cycle.",
    history: "The Rotlands' cycle of decay and rebirth created the Bullywugs, amphibians who thrive in decay while creating new life.",
    physicalTraits: [
      "4' to 5' tall",
      "Frog-like appearance",
      "Powerful jumping legs",
      "Sticky tongue"
    ],
    culturalTraits: [
      "Worship the bog cycle",
      "Build on stilts",
      "Ferment everything",
      "Croak-speak language"
    ],
    commonShards: ["rotlands"],
    statBonuses: { agi: 2, str: 1, charm: -2 },
    specialAbilities: [
      "Amphibious: Breathe air and water",
      "Standing Leap: Jump far distances",
      "Sticky Tongue: Grab at range",
      "Swamp Camouflage: Hide in wetlands"
    ],
    weaknesses: [
      "Dry out quickly",
      "Primitive culture",
      "Ugly to most races"
    ],
    alignment: "Neutral evil (swamp-law)",
    lifespan: "30-40 years"
  },

  triton: {
    id: "triton",
    name: "Triton",
    category: "new",
    description: "Deep sea nobles who rule the ocean's depths.",
    history: "Created by the ocean itself to be its voice and guardians. Tritons see themselves as rightful rulers of all waters.",
    physicalTraits: [
      "5'6\" to 6'6\" tall",
      "Blue-green skin",
      "Fins and scales",
      "Bioluminescent markings"
    ],
    culturalTraits: [
      "Noble and proud",
      "Protect ocean secrets",
      "Complex underwater cities",
      "Speak with sea creatures"
    ],
    commonShards: ["endless_fleet"],
    statBonuses: { str: 1, int: 1, charm: 2 },
    specialAbilities: [
      "Amphibious: Breathe air and water",
      "Deep Speech: Communicate underwater",
      "Pressure Immunity: Any depth",
      "Command Sea Creatures: Limited control"
    ],
    weaknesses: [
      "Arrogant attitude",
      "Desert vulnerability",
      "Must return to water daily"
    ],
    alignment: "Lawful good (ocean law)",
    lifespan: "200-250 years"
  },

  witch_kin: {
    id: "witch-kin",
    name: "Witch-Kin",
    category: "new",
    description: "Humans transformed by swamp magic and curses.",
    history: "Those who made pacts with the Bog Heart became Witch-Kin, gaining power over curses and decay but losing their humanity.",
    physicalTraits: [
      "5' to 6' tall",
      "Greenish or purple skin",
      "Hair like swamp moss",
      "One eye always different"
    ],
    culturalTraits: [
      "Trade in curses",
      "Brew potions from decay",
      "Form covens",
      "Speak in riddles"
    ],
    commonShards: ["rotlands"],
    statBonuses: { int: 3, charm: 1, str: -1 },
    specialAbilities: [
      "Curse Weaving: Create curses",
      "Bog Sight: See through swamp",
      "Decay Touch: Rot organic matter",
      "Familiar: Swamp creature companion"
    ],
    weaknesses: [
      "Iron burns them",
      "Running water blocks magic",
      "Must fulfill bargains"
    ],
    alignment: "Chaotic neutral",
    lifespan: "100-150 years"
  }
};

// Get race by ID
export function getRaceById(raceId: string): Race | undefined {
  // Handle special cases for compound race names
  const normalizedId = raceId.toLowerCase().replace(/-/g, "_");
  return races[normalizedId];
}

// Get all races in a category
export function getRacesByCategory(category: "old" | "adapted" | "new"): Race[] {
  return Object.values(races).filter(race => race.category === category);
}

// Get races common to a specific Shard
export function getRacesByShard(shardId: string): Race[] {
  return Object.values(races).filter(race => 
    race.commonShards.includes(shardId) || race.commonShards.includes("all")
  );
}

// Calculate total stat bonuses for a race
export function getRaceTotalStats(raceId: string): Record<string, number> {
  const race = getRaceById(raceId);
  if (!race) return {};
  
  const baseStats = {
    str: 0,
    agi: 0,
    int: 0,
    charm: 0,
    luck: 0
  };
  
  // Apply race bonuses
  if (race.statBonuses.all) {
    // Human special case: +1 to all
    Object.keys(baseStats).forEach(stat => {
      baseStats[stat] = race.statBonuses.all || 0;
    });
  } else {
    Object.entries(race.statBonuses).forEach(([stat, bonus]) => {
      if (stat in baseStats) {
        baseStats[stat] = bonus;
      }
    });
  }
  
  return baseStats;
}