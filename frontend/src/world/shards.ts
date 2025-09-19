export interface Shard {
  id: string;
  name: string;
  description: string;
  biome: string;
  races: string[];
  majorLocations: Location[];
  uniqueFeatures: string[];
  shardPower: string;
  connections: string[]; // Other shards accessible via void paths
}

export interface Location {
  id: string;
  name: string;
  description: string;
  type: "city" | "landmark" | "dungeon" | "sacred" | "ruin" | "natural";
  encounters?: string[];
}

export const shards: Record<string, Shard> = {
  caverndeep: {
    id: "caverndeep",
    name: "The Caverndeep",
    description: "Underground kingdom beneath floating rock masses, where sunlight never reaches and bioluminescent fungi provide the only natural light.",
    biome: "underground",
    races: ["orc", "goblin", "troll", "kobold"],
    majorLocations: [
      {
        id: "dripping_throne",
        name: "The Dripping Throne",
        description: "Goblin King's stalactite palace, constantly growing from mineral deposits",
        type: "city",
        encounters: ["The Goblin King's Challenge", "Mineral Rights Dispute"]
      },
      {
        id: "mushroom_megalopolis",
        name: "Mushroom Megalopolis",
        description: "Bioluminescent fungal forest where Trolls cultivate food",
        type: "natural",
        encounters: ["The Mushroom Plague", "Spore Harvest Festival"]
      },
      {
        id: "ore_hearts",
        name: "The Ore Hearts",
        description: "Three massive caverns where Orcs mine Shard Crystals",
        type: "landmark",
        encounters: ["Ore War", "Crystal Corruption"]
      },
      {
        id: "kobold_warrens",
        name: "Kobold Warrens",
        description: "Maze-like tunnels filled with traps and treasures",
        type: "dungeon",
        encounters: ["Kobold King's Challenge", "The Trap Gauntlet"]
      },
      {
        id: "sunless_sea",
        name: "The Sunless Sea",
        description: "Underground ocean with blind fish and phosphorescent tides",
        type: "natural",
        encounters: ["The Deep Whispers", "Phosphorescent Tide"]
      },
      {
        id: "echo_chamber",
        name: "Echo Chamber",
        description: "Sacred cave where voices of the past still resonate",
        type: "sacred",
        encounters: ["Voices of the Sundering", "The Echo Prophet"]
      },
      {
        id: "the_descent",
        name: "The Descent",
        description: "Bottomless pit connecting to other Shards, heavily guarded",
        type: "landmark",
        encounters: ["Void Walker Ambush", "The Falling City"]
      }
    ],
    uniqueFeatures: [
      "No natural light; time measured by water-drip cycles",
      "Earthquakes reveal new passages weekly",
      "Underground rivers carry messages between settlements",
      "Gravity increases the deeper you go"
    ],
    shardPower: "Shadow manipulation and enhanced darkvision",
    connections: ["rotlands", "chainlands", "forgotten_sanctum"]
  },

  everwood: {
    id: "everwood",
    name: "The Everwood",
    description: "Ancient forest suspended in eternal twilight, where time flows differently and trees grow both up and down from the Shard.",
    biome: "forest",
    races: ["elf", "human", "halfling", "gnome"],
    majorLocations: [
      {
        id: "rootcrown",
        name: "Rootcrown",
        description: "Elven capital built in an inverted tree growing downward",
        type: "city",
        encounters: ["The Immortal Court", "Root Rot Conspiracy"]
      },
      {
        id: "crossing_circles",
        name: "The Crossing Circles",
        description: "Halfling villages connected by rope bridges",
        type: "city",
        encounters: ["Harvest Festival", "Bridge Troll Toll"]
      },
      {
        id: "gnomengarde",
        name: "Gnomengarde",
        description: "Mechanical treehouse city with clockwork elevators",
        type: "city",
        encounters: ["Invention Gone Wrong", "The Clockwork Rebellion"]
      },
      {
        id: "singing_glade",
        name: "The Singing Glade",
        description: "Where trees hum memories of the old world",
        type: "sacred",
        encounters: ["Memory Harvest", "The Last Song"]
      },
      {
        id: "timekeepers_grove",
        name: "Timekeeper's Grove",
        description: "Ancient trees where each ring represents a century",
        type: "landmark",
        encounters: ["The Time-Lost Child", "Chronological Paradox"]
      },
      {
        id: "verdant_library",
        name: "The Verdant Library",
        description: "Living books grown from tree bark",
        type: "sacred",
        encounters: ["The Growing Story", "Knowledge Parasites"]
      },
      {
        id: "canopys_end",
        name: "Canopy's End",
        description: "Edge of the Shard where trees grow into the void",
        type: "landmark",
        encounters: ["Void Birds", "The Edge Walker"]
      }
    ],
    uniqueFeatures: [
      "Seasons change by location, not time",
      "Trees whisper warnings of danger",
      "Paths reshape themselves at night",
      "Time passes at different rates in different groves"
    ],
    shardPower: "Nature speech and time dilation abilities",
    connections: ["driftlands", "athenaeum", "scorched_expanse"]
  },

  driftlands: {
    id: "driftlands",
    name: "The Driftlands",
    description: "Collection of floating city-islands that serve as the hub of inter-Shard trade and diplomacy.",
    biome: "sky_city",
    races: ["dwarf", "human", "halfling", "half-orc"],
    majorLocations: [
      {
        id: "skyhold_tavern",
        name: "Skyhold Tavern",
        description: "The original awakening tavern, now a pilgrimage site",
        type: "landmark",
        encounters: ["The Awakening Anniversary", "Tavern Brawl Tournament"]
      },
      {
        id: "grand_bazaar",
        name: "The Grand Bazaar",
        description: "Mile-wide floating market platform",
        type: "city",
        encounters: ["Merchant Prince's Gambit", "The Counterfeit Crystal"]
      },
      {
        id: "forge_islands",
        name: "Dwarven Forge-Islands",
        description: "Industrial platforms producing skyship parts",
        type: "city",
        encounters: ["The Forge Strike", "Skyship Sabotage"]
      },
      {
        id: "neutral_zone",
        name: "The Neutral Zone",
        description: "Diplomatic island for inter-Shard negotiations",
        type: "landmark",
        encounters: ["The Peace Summit", "Assassination Attempt"]
      },
      {
        id: "broken_bridge",
        name: "Broken Bridge",
        description: "Half-finished bridge to nowhere, testament to failed reunification",
        type: "ruin",
        encounters: ["The Bridge Ghost", "Reunification Cult"]
      },
      {
        id: "underhangs",
        name: "The Underhangs",
        description: "Slums built on the undersides of islands",
        type: "city",
        encounters: ["The Gravity Slums", "Underhang Uprising"]
      },
      {
        id: "cloud_harbor",
        name: "Cloud Harbor",
        description: "Docking station for void-walking vessels",
        type: "landmark",
        encounters: ["Sky Pirate Invasion", "The Ghost Fleet"]
      }
    ],
    uniqueFeatures: [
      "Islands slowly orbit each other",
      "Zip-lines and gliders for inter-island travel",
      "Gravity occasionally reverses on smaller islands",
      "Trade winds carry news between platforms"
    ],
    shardPower: "Gravity manipulation and enhanced balance",
    connections: ["everwood", "endless_fleet", "all_shards"]
  },

  scorched_expanse: {
    id: "scorched_expanse",
    name: "The Scorched Expanse",
    description: "Glass desert created from magical fire, where ancient buried cities hold pre-Sundering treasures.",
    biome: "desert",
    races: ["human", "lizardfolk", "dragonborn", "tiefling"],
    majorLocations: [
      {
        id: "mirage_metropolis",
        name: "Mirage Metropolis",
        description: "City that only appears at noon",
        type: "city",
        encounters: ["The Noon Market", "Mirage Thieves"]
      },
      {
        id: "glass_canyons",
        name: "The Glass Canyons",
        description: "Melted sand formations creating rainbow valleys",
        type: "natural",
        encounters: ["The Glass Dragon", "Crystal Harvest"]
      },
      {
        id: "dragons_last_stand",
        name: "Dragon's Last Stand",
        description: "Crystallized remains of an ancient dragon",
        type: "landmark",
        encounters: ["Dragon's Curse", "The Last Breath"]
      },
      {
        id: "buried_pyramid",
        name: "The Buried Pyramid",
        description: "Pre-Sundering structure half-submerged in sand",
        type: "ruin",
        encounters: ["Pyramid Rising", "Ancient Guardians"]
      },
      {
        id: "salamander_oasis",
        name: "Salamander Oasis",
        description: "Fire-spring where Lizardfolk gather",
        type: "natural",
        encounters: ["The Oasis War", "Fire Spring Ritual"]
      },
      {
        id: "prophecy_dunes",
        name: "The Prophecy Dunes",
        description: "Sandstorms here show possible futures",
        type: "sacred",
        encounters: ["Prophecy Hunters", "Future War Vision"]
      },
      {
        id: "tiefling_monastery",
        name: "Tiefling Monastery",
        description: "Obsidian tower where infernal pacts are studied",
        type: "sacred",
        encounters: ["Infernal Studies", "The Devil's Library"]
      }
    ],
    uniqueFeatures: [
      "Sand turns to glass during midday heat",
      "Nighttime temperatures drop to freezing",
      "Buried cities emerge during eclipses",
      "Sandstorms carry prophetic visions"
    ],
    shardPower: "Fire resistance and prophecy sight",
    connections: ["everwood", "frozen_peaks", "crimson_fields"]
  },

  endless_fleet: {
    id: "endless_fleet",
    name: "The Endless Fleet",
    description: "Perpetually sailing armada of connected vessels where ships grow like coral and the ocean hides abyssal horrors.",
    biome: "ocean",
    races: ["human", "elf", "merfolk", "triton"],
    majorLocations: [
      {
        id: "flagship_leviathan",
        name: "The Flagship Leviathan",
        description: "Carrier-sized vessel serving as capital",
        type: "city",
        encounters: ["Admiral's Court", "Mutiny Rising"]
      },
      {
        id: "growing_hulls",
        name: "The Growing Hulls",
        description: "Ships that spawn smaller vessels",
        type: "natural",
        encounters: ["Ship Birth Ceremony", "Hull Cancer"]
      },
      {
        id: "shipwreck_shanties",
        name: "Shipwreck Shanties",
        description: "Destroyed ships lashed together as towns",
        type: "city",
        encounters: ["Salvage Rights", "The Wreck Walker"]
      },
      {
        id: "pearl_depths",
        name: "The Pearl Depths",
        description: "Underwater merfolk cities beneath the fleet",
        type: "city",
        encounters: ["Deep Trade", "The Abyssal Threat"]
      },
      {
        id: "storms_eye_inn",
        name: "Storm's Eye Inn",
        description: "Tavern ship that remains stable in any weather",
        type: "landmark",
        encounters: ["Storm Drinking Contest", "The Eternal Calm"]
      },
      {
        id: "crows_nest",
        name: "The Crow's Nest",
        description: "Tallest mast where navigators study void-paths",
        type: "sacred",
        encounters: ["Navigation Prophecy", "Void Storm Warning"]
      },
      {
        id: "tritons_temple",
        name: "Triton's Temple",
        description: "Submarine cathedral that surfaces at full moon",
        type: "sacred",
        encounters: ["Full Moon Ritual", "The Sunken Prophecy"]
      }
    ],
    uniqueFeatures: [
      "Ships never make landfall",
      "The ocean has no visible bottom",
      "Whirlpools lead to other water-Shards",
      "Ships can merge and split like living organisms"
    ],
    shardPower: "Water breathing and current control",
    connections: ["driftlands", "rotlands", "frozen_peaks"]
  },

  frozen_peaks: {
    id: "frozen_peaks",
    name: "The Frozen Peaks",
    description: "Inverted mountains hanging from sky-ice where gravity shifts unpredictably and ice contains frozen memories.",
    biome: "mountain",
    races: ["dwarf", "goliath", "yeti", "human"],
    majorLocations: [
      {
        id: "inverted_summit",
        name: "The Inverted Summit",
        description: "Goliath stronghold at the 'bottom' of the highest peak",
        type: "city",
        encounters: ["Gravity Games", "The Peak War"]
      },
      {
        id: "ice_memory_caves",
        name: "Ice Memory Caves",
        description: "Frozen waterfalls containing past events",
        type: "sacred",
        encounters: ["Memory Theft", "The Frozen Past"]
      },
      {
        id: "gravity_gardens",
        name: "The Gravity Gardens",
        description: "Terraced farms growing in all directions",
        type: "landmark",
        encounters: ["Harvest Flip", "Gravity Storm"]
      },
      {
        id: "yeti_sanctuary",
        name: "Yeti Sanctuary",
        description: "Hidden valley where Yeti practice ancient rites",
        type: "sacred",
        encounters: ["Yeti Prophecy", "The White Silence"]
      },
      {
        id: "crystal_mines",
        name: "The Crystal Mines",
        description: "Dwarven operation extracting ice-locked gems",
        type: "dungeon",
        encounters: ["Mine Collapse", "The Frozen Miners"]
      },
      {
        id: "avalanche_gates",
        name: "Avalanche Gates",
        description: "Controllable snow-slides used for rapid travel",
        type: "landmark",
        encounters: ["Avalanche Assassins", "The Snow Roads"]
      },
      {
        id: "aurora_bridge",
        name: "The Aurora Bridge",
        description: "Light-bridge appearing only during solar storms",
        type: "sacred",
        encounters: ["Aurora Crossing", "The Light Walker"]
      }
    ],
    uniqueFeatures: [
      "Gravity shifts based on elevation",
      "Ice never melts, only sublimates",
      "Sound carries for miles in thin air",
      "Time moves slower at higher altitudes"
    ],
    shardPower: "Gravity defiance and ice shaping",
    connections: ["scorched_expanse", "endless_fleet", "battlefield"]
  },

  rotlands: {
    id: "rotlands",
    name: "The Rotlands",
    description: "Decomposing remains of the old world, a living swamp that consumes and rebirths everything within it.",
    biome: "swamp",
    races: ["lizardfolk", "goblin", "bullywug", "witch-kin"],
    majorLocations: [
      {
        id: "bile_pools",
        name: "The Bile Pools",
        description: "Acidic lakes where Bullywugs build stilt cities",
        type: "city",
        encounters: ["Acid Rain", "The Stilt Wars"]
      },
      {
        id: "corpsebloom_garden",
        name: "Corpsebloom Garden",
        description: "Where death breeds new life",
        type: "natural",
        encounters: ["Death Bloom Festival", "The Eternal Garden"]
      },
      {
        id: "hag_havens",
        name: "The Hag Havens",
        description: "Witch-kin villages hidden by illusions",
        type: "city",
        encounters: ["Curse Market", "The Hag Queen"]
      },
      {
        id: "bog_heart",
        name: "Bog Heart",
        description: "Pulsing center of the swamp's consciousness",
        type: "sacred",
        encounters: ["The Swamp's Hunger", "Heart Corruption"]
      },
      {
        id: "fermentation_vats",
        name: "The Fermentation Vats",
        description: "Goblin breweries making swamp ales",
        type: "landmark",
        encounters: ["Brewing Competition", "The Perfect Poison"]
      },
      {
        id: "decays_cathedral",
        name: "Decay's Cathedral",
        description: "Temple where death is celebrated",
        type: "sacred",
        encounters: ["Death Ceremony", "The Undying Priest"]
      },
      {
        id: "rebirth_springs",
        name: "The Rebirth Springs",
        description: "Waters that restore but transform",
        type: "sacred",
        encounters: ["Rebirth Gone Wrong", "The Changed Ones"]
      }
    ],
    uniqueFeatures: [
      "The swamp is a single living organism",
      "Dead things decompose in minutes",
      "Diseases here grant powers instead of weakness",
      "Everything eventually becomes part of the bog"
    ],
    shardPower: "Death sight and decay/renewal manipulation",
    connections: ["caverndeep", "endless_fleet", "chainlands"]
  },

  forgotten_sanctum: {
    id: "forgotten_sanctum",
    name: "The Forgotten Sanctum",
    description: "Floating temple-cities from before the Sundering where technology and magic blend, and time loops are common.",
    biome: "ruins",
    races: ["elf", "human", "warforged", "changeling"],
    majorLocations: [
      {
        id: "paradox_palace",
        name: "The Paradox Palace",
        description: "Building existing in multiple timelines",
        type: "ruin",
        encounters: ["Timeline Collapse", "The Many Kings"]
      },
      {
        id: "archive_of_faces",
        name: "Archive of Faces",
        description: "Changeling museum of stolen identities",
        type: "landmark",
        encounters: ["Identity Crisis", "The Face Thief"]
      },
      {
        id: "gear_gardens",
        name: "The Gear Gardens",
        description: "Warforged maintenance facilities",
        type: "city",
        encounters: ["Warforged Awakening", "The Rust Plague"]
      },
      {
        id: "temporal_square",
        name: "Temporal Square",
        description: "Plaza where past, present, and future intersect",
        type: "landmark",
        encounters: ["Time Market", "The Temporal Loop"]
      },
      {
        id: "fractured_observatory",
        name: "The Fractured Observatory",
        description: "Telescope showing other Shards' pasts",
        type: "sacred",
        encounters: ["Past Visions", "The Observer"]
      },
      {
        id: "memory_lane",
        name: "Memory Lane",
        description: "Street where walking backward reverses time",
        type: "landmark",
        encounters: ["Memory Plague", "The Backward Walker"]
      },
      {
        id: "null_tower",
        name: "The Null Tower",
        description: "Structure existing outside normal space",
        type: "ruin",
        encounters: ["Void Entry", "The Non-Existence"]
      }
    ],
    uniqueFeatures: [
      "Architecture defies physics",
      "Rooms bigger inside than outside",
      "Writing on walls changes when not observed",
      "Multiple versions of people can exist simultaneously"
    ],
    shardPower: "Techno-magic fusion and temporal glimpses",
    connections: ["caverndeep", "athenaeum", "driftlands"]
  },

  chainlands: {
    id: "chainlands",
    name: "The Chainlands",
    description: "Prison-realm of interconnected dungeons controlled by mysterious Wardens, where freedom must be earned.",
    biome: "dungeon",
    races: ["human", "half-orc", "tiefling", "goblin"],
    majorLocations: [
      {
        id: "central_panopticon",
        name: "The Central Panopticon",
        description: "Warden's all-seeing tower",
        type: "dungeon",
        encounters: ["Warden's Judgment", "The All-Seeing Eye"]
      },
      {
        id: "liberation_square",
        name: "Liberation Square",
        description: "Where escaped prisoners gather",
        type: "city",
        encounters: ["The Great Escape", "Freedom Fighter"]
      },
      {
        id: "infinite_cells",
        name: "The Infinite Cells",
        description: "Dungeons that replicate endlessly",
        type: "dungeon",
        encounters: ["Cell Maze", "The Endless Prison"]
      },
      {
        id: "tortures_end",
        name: "Torture's End",
        description: "Rehabilitation center run by reformed guards",
        type: "landmark",
        encounters: ["Redemption Trial", "The Reformed Torturer"]
      },
      {
        id: "underground_railroad",
        name: "The Underground Railroad",
        description: "Secret escape network",
        type: "dungeon",
        encounters: ["Escape Route", "The Chain Breakers"]
      },
      {
        id: "chain_market",
        name: "Chain Market",
        description: "Black market in the prison depths",
        type: "city",
        encounters: ["Contraband Trade", "The Prison Economy"]
      },
      {
        id: "gallows_tree",
        name: "The Gallows Tree",
        description: "Execution site that resurrects the condemned",
        type: "sacred",
        encounters: ["The Hanging Judge", "Death's Reprieve"]
      }
    ],
    uniqueFeatures: [
      "Chains connect all structures",
      "Freedom must be earned through trials",
      "Former prisoners gain immunity to restraints",
      "The Wardens' true nature remains unknown"
    ],
    shardPower: "Lock breaking and chain control",
    connections: ["caverndeep", "rotlands", "crimson_fields"]
  },

  crimson_fields: {
    id: "crimson_fields",
    name: "The Crimson Fields",
    description: "Eternal battlefield where wars never end and the dead rise at dawn to fight again.",
    biome: "battlefield",
    races: ["orc", "human", "dwarf", "dragonborn"],
    majorLocations: [
      {
        id: "war_tent_eternal",
        name: "The War Tent Eternal",
        description: "Command center existing in all armies simultaneously",
        type: "landmark",
        encounters: ["The Eternal General", "War Council"]
      },
      {
        id: "bone_hill",
        name: "Bone Hill",
        description: "Mountain of skulls from countless battles",
        type: "landmark",
        encounters: ["The Skull Throne", "Bone Harvest"]
      },
      {
        id: "neutral_medical_zone",
        name: "The Neutral Medical Zone",
        description: "Only place where fighting stops",
        type: "sacred",
        encounters: ["The Peace Disease", "Healer's Oath"]
      },
      {
        id: "arsenal_of_ages",
        name: "Arsenal of Ages",
        description: "Weapons from every era of warfare",
        type: "dungeon",
        encounters: ["The Living Weapon", "Arsenal Raid"]
      },
      {
        id: "victory_monument",
        name: "The Victory Monument",
        description: "Changes dedication based on daily winner",
        type: "landmark",
        encounters: ["Monument Shift", "Victory Ceremony"]
      },
      {
        id: "blood_river",
        name: "Blood River",
        description: "Literal river of blood that never dries",
        type: "natural",
        encounters: ["Blood Magic", "The Crimson Tide"]
      },
      {
        id: "resurrection_circles",
        name: "The Resurrection Circles",
        description: "Where warriors rise each dawn",
        type: "sacred",
        encounters: ["Dawn Rising", "The Eternal Champion"]
      }
    ],
    uniqueFeatures: [
      "Combat is mandatory at sunrise",
      "Death is temporary until sunset",
      "Victories here influence other Shards' politics",
      "Blood never dries or decays"
    ],
    shardPower: "Battle fury and undying will",
    connections: ["scorched_expanse", "frozen_peaks", "chainlands"]
  },

  athenaeum: {
    id: "athenaeum",
    name: "The Athenaeum",
    description: "Infinite library containing all knowledge where books can trap readers and words have literal power.",
    biome: "library",
    races: ["elf", "gnome", "human", "tiefling"],
    majorLocations: [
      {
        id: "the_index",
        name: "The Index",
        description: "Central catalog that knows all books' locations",
        type: "landmark",
        encounters: ["The Lost Entry", "Index Corruption"]
      },
      {
        id: "fiction_wing",
        name: "Fiction Wing",
        description: "Books that make their stories real",
        type: "dungeon",
        encounters: ["Story Escape", "The Living Tale"]
      },
      {
        id: "forbidden_stacks",
        name: "The Forbidden Stacks",
        description: "Dangerous knowledge under lock and key",
        type: "dungeon",
        encounters: ["Knowledge Thieves", "The Banned Books"]
      },
      {
        id: "scroll_gardens",
        name: "Scroll Gardens",
        description: "Where books grow on trees",
        type: "natural",
        encounters: ["Harvest Reading", "The Book Trees"]
      },
      {
        id: "reading_rooms",
        name: "The Reading Rooms",
        description: "Private dimensions for study",
        type: "sacred",
        encounters: ["Dimension Trap", "The Scholar's Prison"]
      },
      {
        id: "biography_boulevard",
        name: "Biography Boulevard",
        description: "Living histories that update in real-time",
        type: "city",
        encounters: ["Living Biography", "The Life Writers"]
      },
      {
        id: "blank_books",
        name: "The Blank Books",
        description: "Unwritten tomes awaiting their stories",
        type: "sacred",
        encounters: ["The Unwritten Story", "Blank Slate"]
      }
    ],
    uniqueFeatures: [
      "Books can trap readers inside their stories",
      "Destroying a book erases its subject from reality",
      "Librarians exist partially as text",
      "Knowledge literally is power here"
    ],
    shardPower: "Word weaving and memory extraction",
    connections: ["everwood", "forgotten_sanctum", "driftlands"]
  }
};

// Void paths between Shards
export const voidPaths = {
  merchantsRoad: {
    name: "The Merchant's Road",
    description: "Safest but longest route between Shards",
    difficulty: "easy",
    duration: "7 days",
    encounters: ["Void Merchants", "Path Pirates"]
  },
  warriorsLeap: {
    name: "The Warrior's Leap",
    description: "Fast but violent passage",
    difficulty: "hard",
    duration: "1 day",
    encounters: ["Void Beasts", "Battle Echoes"]
  },
  scholarsBridge: {
    name: "The Scholar's Bridge",
    description: "Requires answering riddles",
    difficulty: "medium",
    duration: "3 days",
    encounters: ["Riddle Sphinx", "Knowledge Test"]
  },
  foolsChance: {
    name: "The Fool's Chance",
    description: "Random destination",
    difficulty: "random",
    duration: "instant",
    encounters: ["Chaos Storm", "Lost Souls"]
  }
};

// Get shard by location ID (for intro story integration)
export function getShardByLocation(locationId: string): Shard | undefined {
  const shardMap: Record<string, string> = {
    cave: "caverndeep",
    forest: "everwood",
    tavern: "driftlands",
    desert: "scorched_expanse",
    ship: "endless_fleet",
    mountain: "frozen_peaks",
    swamp: "rotlands",
    ruins: "forgotten_sanctum",
    dungeon: "chainlands",
    battlefield: "crimson_fields",
    library: "athenaeum"
  };
  
  const shardId = shardMap[locationId];
  return shardId ? shards[shardId] : undefined;
}

// Get racial bonuses based on Shard
export function getShardBonus(shardId: string): Record<string, number> {
  const bonuses: Record<string, Record<string, number>> = {
    caverndeep: { str: 2, agi: 1 },
    everwood: { int: 2, charm: 1 },
    driftlands: { charm: 2, luck: 1 },
    scorched_expanse: { int: 1, agi: 2 },
    endless_fleet: { agi: 2, luck: 1 },
    frozen_peaks: { str: 2, int: 1 },
    rotlands: { int: 2, str: 1 },
    forgotten_sanctum: { int: 3 },
    chainlands: { str: 1, agi: 1, luck: 1 },
    crimson_fields: { str: 3 },
    athenaeum: { int: 2, charm: 1 }
  };
  
  return bonuses[shardId] || {};
}