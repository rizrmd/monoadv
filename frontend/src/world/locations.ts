import { shards } from "./shards";

export interface DetailedLocation {
  id: string;
  shardId: string;
  name: string;
  description: string;
  type: "city" | "landmark" | "dungeon" | "sacred" | "ruin" | "natural" | "void";
  environment?: "cave" | "forest" | "tavern" | "desert" | "ship" | "mountain" | "swamp" | "ruins" | "dungeon" | "battlefield" | "library" | "floating" | "underwater" | "void" | "underground_forest" | "tree_city";
  population?: number;
  dangers: string[];
  treasures: string[];
  npcs: NPC[];
  questHooks: string[];
  connectedLocations: string[];
}

export interface NPC {
  name: string;
  race: string;
  role: string;
  description: string;
  questGiver?: boolean;
}

// Inter-Shard locations in the Void Between
export const voidLocations: Record<string, DetailedLocation> = {
  waystation_alpha: {
    id: "waystation_alpha",
    shardId: "void",
    name: "Waystation Alpha",
    description: "A massive crystalline structure floating in the void, serving as a rest stop for void-walkers between Shards.",
    type: "void",
    environment: "void",
    population: 500,
    dangers: ["Void storms", "Reality tears", "Lost souls"],
    treasures: ["Void crystals", "Shard maps", "Dimensional anchors"],
    npcs: [
      {
        name: "Keeper Zyx",
        race: "warforged",
        role: "Station Master",
        description: "Ancient construct who maintains the waystation",
        questGiver: true
      },
      {
        name: "Mad Molly",
        race: "human",
        role: "Void Guide",
        description: "Insane but reliable guide through void paths",
        questGiver: true
      }
    ],
    questHooks: [
      "Rescue mission for lost void-walkers",
      "Repair the station's reality anchors",
      "Investigate strange signals from the Lost Shard"
    ],
    connectedLocations: ["all_shards"]
  },

  night_market: {
    id: "night_market",
    shardId: "void",
    name: "The Night Market",
    description: "A traveling bazaar that appears in the void between Shards, dealing in memories, dreams, and forbidden goods.",
    type: "void",
    environment: "void",
    population: 1000,
    dangers: ["Memory thieves", "Dream parasites", "Void customs enforcement"],
    treasures: ["Bottled memories", "Dream essence", "Pre-Sundering artifacts"],
    npcs: [
      {
        name: "The Merchant of Moments",
        race: "changeling",
        role: "Memory Trader",
        description: "Buys and sells memories like commodities",
        questGiver: true
      },
      {
        name: "Whisper",
        race: "tiefling",
        role: "Black Market Dealer",
        description: "Trades in items banned across all Shards",
        questGiver: true
      }
    ],
    questHooks: [
      "Retrieve a stolen memory",
      "Smuggle contraband between Shards",
      "Find the market's true owner"
    ],
    connectedLocations: ["random_shard_each_night"]
  },

  lost_shard: {
    id: "lost_shard",
    shardId: "void",
    name: "The Lost Shard",
    description: "Mythical 12th realm that disappeared during the Sundering, occasionally glimpsed in the deepest void.",
    type: "void",
    environment: "void",
    population: 0,
    dangers: ["Time loops", "Reality collapse", "The Forgotten Ones"],
    treasures: ["Origin artifacts", "True history scrolls", "Sundering fragments"],
    npcs: [
      {
        name: "The Last Witness",
        race: "ancient_elf",
        role: "Keeper of Truth",
        description: "Only survivor who remembers the Sundering",
        questGiver: true
      }
    ],
    questHooks: [
      "Discover why the Shard was lost",
      "Prevent its return or ensure it",
      "Learn the true cause of the Sundering"
    ],
    connectedLocations: ["unstable_connections"]
  },

  the_confluence: {
    id: "the_confluence",
    shardId: "void",
    name: "The Confluence",
    description: "Where all Shard energies meet - a maelstrom of pure chaos and creation.",
    type: "void",
    environment: "void",
    population: 0,
    dangers: ["Instant death", "Soul fragmentation", "Temporal displacement"],
    treasures: ["Pure Shard essence", "Creation sparks", "The First Words"],
    npcs: [
      {
        name: "The Void Mother",
        race: "deity",
        role: "Goddess of the Between",
        description: "Divine entity of the spaces between reality",
        questGiver: false
      }
    ],
    questHooks: [
      "Witness the birth of a new Shard",
      "Retrieve essence to save a dying Shard",
      "Meet the Void Mother"
    ],
    connectedLocations: ["requires_divine_intervention"]
  }
};

// Detailed location expansions for each Shard
export const detailedLocations: Record<string, DetailedLocation> = {
  // Caverndeep Locations
  dripping_throne: {
    id: "dripping_throne",
    shardId: "caverndeep",
    name: "The Dripping Throne",
    description: "A massive stalactite palace where mineral deposits constantly add new rooms and passages. The Goblin King rules from a throne of living stone.",
    type: "city",
    environment: "cave",
    population: 5000,
    dangers: ["Cave-ins", "Goblin politics", "Mineral poisoning"],
    treasures: ["Crystal crown", "Mineral wealth", "Ancient goblin artifacts"],
    npcs: [
      {
        name: "King Skritchnik the Eternal",
        race: "goblin",
        role: "Goblin King",
        description: "Immortal ruler sustained by cave minerals",
        questGiver: true
      },
      {
        name: "Glimmer",
        race: "kobold",
        role: "Court Jester/Spy",
        description: "Knows all the palace secrets",
        questGiver: true
      }
    ],
    questHooks: [
      "Succession crisis among goblin princes",
      "Mineral corruption spreading through palace",
      "Ancient evil sealed in the throne room"
    ],
    connectedLocations: ["mushroom_megalopolis", "kobold_warrens", "echo_chamber"]
  },

  mushroom_megalopolis: {
    id: "mushroom_megalopolis",
    shardId: "caverndeep",
    name: "Mushroom Megalopolis",
    description: "A vast underground forest of bioluminescent fungi, some as tall as trees. Trolls cultivate these mushrooms for food, light, and medicine.",
    type: "natural",
    environment: "underground_forest",
    population: 3000,
    dangers: ["Spore infections", "Hallucinogenic varieties", "Fungal overgrowth"],
    treasures: ["Rare mushroom specimens", "Troll regeneration salves", "Spore bombs"],
    npcs: [
      {
        name: "Grokmar the Gardener",
        race: "troll",
        role: "Master Cultivator",
        description: "Knows every mushroom variety and their uses",
        questGiver: true
      },
      {
        name: "Sporelord",
        race: "fungal_entity",
        role: "Living Colony",
        description: "Sentient mushroom colony with hive mind",
        questGiver: false
      }
    ],
    questHooks: [
      "Mushroom plague threatening food supply",
      "Discover cure using rare fungal variety",
      "Negotiate with the Sporelord consciousness"
    ],
    connectedLocations: ["dripping_throne", "ore_hearts", "sunless_sea"]
  },

  // Everwood Locations
  rootcrown: {
    id: "rootcrown",
    shardId: "everwood",
    name: "Rootcrown",
    description: "The elven capital built in an inverted tree that grows downward from the Shard's edge. Time flows differently in each level.",
    type: "city",
    environment: "tree_city",
    population: 8000,
    dangers: ["Time displacement", "Root rot", "Political intrigue"],
    treasures: ["Timeless artifacts", "Elven wine", "Memory leaves"],
    npcs: [
      {
        name: "Queen Silviana the Eternal",
        race: "elf",
        role: "Immortal Queen",
        description: "Rules from before the Sundering",
        questGiver: true
      },
      {
        name: "Thornwick",
        race: "halfling",
        role: "Time Keeper",
        description: "Maintains temporal stability",
        questGiver: true
      }
    ],
    questHooks: [
      "Time assassin targeting the queen",
      "Root rot threatening city's foundation",
      "Lost prince trapped in time loop"
    ],
    connectedLocations: ["singing_glade", "verdant_library", "canopys_end"]
  },

  gnomengarde: {
    id: "gnomengarde",
    shardId: "everwood",
    name: "Gnomengarde",
    description: "A mechanical marvel of clockwork elevators, steam-powered bridges, and gear-driven platforms built throughout the giant trees.",
    type: "city",
    environment: "forest",
    population: 4000,
    dangers: ["Mechanical failures", "Steam explosions", "Invention accidents"],
    treasures: ["Clockwork devices", "Mechanical blueprints", "Steam crystals"],
    npcs: [
      {
        name: "Cogsworth Tinkerboom",
        race: "gnome",
        role: "Master Inventor",
        description: "Creates impossible machines",
        questGiver: true
      },
      {
        name: "SPROCKET",
        race: "warforged",
        role: "City Maintenance",
        description: "Sentient repair system",
        questGiver: false
      }
    ],
    questHooks: [
      "Clockwork rebellion",
      "Steam crystal shortage",
      "Build device to contact other Shards"
    ],
    connectedLocations: ["crossing_circles", "timekeepers_grove"]
  },

  // Driftlands Locations
  grand_bazaar: {
    id: "grand_bazaar",
    shardId: "driftlands",
    name: "The Grand Bazaar",
    description: "A mile-wide floating platform where merchants from all Shards gather to trade. The market never sleeps.",
    type: "city",
    environment: "floating",
    population: 15000,
    dangers: ["Pickpockets", "Counterfeit goods", "Market crashes"],
    treasures: ["Exotic goods", "Shard crystals", "Information"],
    npcs: [
      {
        name: "Merchant Prince Avalon",
        race: "human",
        role: "Market Controller",
        description: "Owns 30% of all stalls",
        questGiver: true
      },
      {
        name: "Fingers McGraw",
        race: "halfling",
        role: "Thieves Guild Leader",
        description: "Runs the underground market",
        questGiver: true
      }
    ],
    questHooks: [
      "Economic warfare between merchant houses",
      "Counterfeit Shard crystal operation",
      "Steal or protect rare artifact at auction"
    ],
    connectedLocations: ["skyhold_tavern", "forge_islands", "cloud_harbor"]
  },

  // Scorched Expanse Locations
  mirage_metropolis: {
    id: "mirage_metropolis",
    shardId: "scorched_expanse",
    name: "Mirage Metropolis",
    description: "A city that phases in and out of reality, only fully manifesting at noon when the sun is strongest.",
    type: "city",
    environment: "desert",
    population: 10000,
    dangers: ["Reality shifts", "Noon-hunters", "Mirage thieves"],
    treasures: ["Phase gems", "Noon-gold", "Temporal anchors"],
    npcs: [
      {
        name: "Sultan of Shadows",
        race: "tiefling",
        role: "Ruler of Mirages",
        description: "Exists partially in multiple realities",
        questGiver: true
      },
      {
        name: "Ssithra",
        race: "lizardfolk",
        role: "Oasis Keeper",
        description: "Guards the last water source",
        questGiver: true
      }
    ],
    questHooks: [
      "City stuck in permanent noon",
      "Theft during reality shift",
      "Find the city's reality anchor"
    ],
    connectedLocations: ["glass_canyons", "salamander_oasis", "prophecy_dunes"]
  },

  // Endless Fleet Locations
  flagship_leviathan: {
    id: "flagship_leviathan",
    shardId: "endless_fleet",
    name: "The Flagship Leviathan",
    description: "A carrier-sized vessel that serves as the fleet's capital. It has never stopped moving in centuries.",
    type: "city",
    environment: "ship",
    population: 20000,
    dangers: ["Naval battles", "Mutiny", "Sea monsters"],
    treasures: ["Navigation charts", "Admiral's treasure", "Ancient logs"],
    npcs: [
      {
        name: "Admiral Blackwater",
        race: "human",
        role: "Fleet Commander",
        description: "Descendant of original captain",
        questGiver: true
      },
      {
        name: "Coral-Singer Avea",
        race: "merfolk",
        role: "Deep Ambassador",
        description: "Liaison with underwater cities",
        questGiver: true
      }
    ],
    questHooks: [
      "Kraken attacking the fleet",
      "Mutiny brewing below decks",
      "Navigate to the mythical Dry Land"
    ],
    connectedLocations: ["growing_hulls", "pearl_depths", "storms_eye_inn"]
  },

  // Frozen Peaks Locations
  inverted_summit: {
    id: "inverted_summit",
    shardId: "frozen_peaks",
    name: "The Inverted Summit",
    description: "A stronghold built at the 'bottom' of an upside-down mountain, where gravity reverses at the threshold.",
    type: "city",
    environment: "mountain",
    population: 6000,
    dangers: ["Gravity storms", "Avalanches upward", "Altitude sickness"],
    treasures: ["Gravity stones", "Ice crystals", "Summit crown"],
    npcs: [
      {
        name: "Thane Grimrock",
        race: "goliath",
        role: "Mountain Lord",
        description: "Master of gravity manipulation",
        questGiver: true
      },
      {
        name: "Whitefoot",
        race: "yeti",
        role: "Sacred Guardian",
        description: "Protects ancient mountain secrets",
        questGiver: false
      }
    ],
    questHooks: [
      "Gravity failing across the peak",
      "Yeti prophecy coming true",
      "Mining operation awakens ancient evil"
    ],
    connectedLocations: ["ice_memory_caves", "crystal_mines", "aurora_bridge"]
  },

  // Rotlands Locations
  bog_heart: {
    id: "bog_heart",
    shardId: "rotlands",
    name: "Bog Heart",
    description: "The pulsing, living center of the swamp's consciousness. Those who commune with it gain power but lose humanity.",
    type: "sacred",
    environment: "swamp",
    population: 100,
    dangers: ["Mind absorption", "Bog possession", "Toxic fumes"],
    treasures: ["Life essence", "Swamp pearls", "Memory sap"],
    npcs: [
      {
        name: "The Bog Witch",
        race: "witch-kin",
        role: "Heart Speaker",
        description: "Translates the swamp's will",
        questGiver: true
      },
      {
        name: "Gulpgut",
        race: "bullywug",
        role: "Bog Priest",
        description: "Worships the living swamp",
        questGiver: false
      }
    ],
    questHooks: [
      "Swamp gaining sentience",
      "Corruption spreading to other Shards",
      "Commune with the Bog Heart"
    ],
    connectedLocations: ["bile_pools", "corpsebloom_garden", "rebirth_springs"]
  },

  // Forgotten Sanctum Locations
  paradox_palace: {
    id: "paradox_palace",
    shardId: "forgotten_sanctum",
    name: "The Paradox Palace",
    description: "A building that exists in multiple timelines simultaneously. Different versions of the same people live on each floor.",
    type: "ruin",
    environment: "ruins",
    population: -1, // Undefined due to temporal paradoxes
    dangers: ["Timeline collision", "Paradox loops", "Temporal erasure"],
    treasures: ["Time shards", "Parallel artifacts", "Future technology"],
    npcs: [
      {
        name: "The Many Kings",
        race: "human",
        role: "Temporal Ruler(s)",
        description: "All versions of the same king from different timelines",
        questGiver: true
      },
      {
        name: "Flux",
        race: "changeling",
        role: "Timeline Navigator",
        description: "Exists in all timelines at once",
        questGiver: true
      }
    ],
    questHooks: [
      "Prevent timeline collapse",
      "Find the original timeline",
      "Stop temporal assassination"
    ],
    connectedLocations: ["temporal_square", "memory_lane", "null_tower"]
  },

  // Chainlands Locations
  central_panopticon: {
    id: "central_panopticon",
    shardId: "chainlands",
    name: "The Central Panopticon",
    description: "The Warden's all-seeing tower from which every cell in the Chainlands can be observed. No one has seen the Warden.",
    type: "dungeon",
    environment: "dungeon",
    population: 50000, // Prisoners
    dangers: ["Constant surveillance", "Warden justice", "Prison riots"],
    treasures: ["Confiscated items", "Freedom papers", "Warden secrets"],
    npcs: [
      {
        name: "The Warden",
        race: "unknown",
        role: "Prison Overseer",
        description: "Never seen, always watching",
        questGiver: false
      },
      {
        name: "Trustee Marcus",
        race: "half-orc",
        role: "Prisoner Leader",
        description: "Earned privileges through decades of imprisonment",
        questGiver: true
      }
    ],
    questHooks: [
      "Discover the Warden's identity",
      "Great prison break",
      "Prove innocence for wrongly accused"
    ],
    connectedLocations: ["infinite_cells", "liberation_square", "gallows_tree"]
  },

  // Crimson Fields Locations
  resurrection_circles: {
    id: "resurrection_circles",
    shardId: "crimson_fields",
    name: "The Resurrection Circles",
    description: "Sacred grounds where fallen warriors rise each dawn to fight again. The magic here defies death itself.",
    type: "sacred",
    environment: "battlefield",
    population: 0, // Dead by night, alive by day
    dangers: ["Eternal combat", "War madness", "Death loops"],
    treasures: ["Immortal weapons", "War medals", "Battle standards"],
    npcs: [
      {
        name: "The Eternal Champion",
        race: "dragonborn",
        role: "Undefeated Warrior",
        description: "Has died 10,000 times and still fights",
        questGiver: true
      },
      {
        name: "Mercy",
        race: "human",
        role: "Combat Medic",
        description: "Tries to save those who wish to truly die",
        questGiver: true
      }
    ],
    questHooks: [
      "Break the resurrection curse",
      "Win 7 consecutive battles",
      "Find the source of eternal war"
    ],
    connectedLocations: ["bone_hill", "neutral_medical_zone", "blood_river"]
  },

  // Athenaeum Locations
  forbidden_stacks: {
    id: "forbidden_stacks",
    shardId: "athenaeum",
    name: "The Forbidden Stacks",
    description: "Dangerous knowledge locked away - books that kill readers, erase memories, or rewrite reality itself.",
    type: "dungeon",
    environment: "library",
    population: 50,
    dangers: ["Killer books", "Memory erasure", "Reality alterations"],
    treasures: ["Forbidden knowledge", "Reality manuscripts", "Divine words"],
    npcs: [
      {
        name: "The Blind Librarian",
        race: "elf",
        role: "Forbidden Knowledge Keeper",
        description: "Blinded himself to safely handle dangerous books",
        questGiver: true
      },
      {
        name: "Page",
        race: "living_book",
        role: "Sentient Encyclopedia",
        description: "A book that gained consciousness",
        questGiver: false
      }
    ],
    questHooks: [
      "Retrieve dangerous knowledge",
      "Stop the book burning cult",
      "Find the Book of Unmaking"
    ],
    connectedLocations: ["the_index", "fiction_wing", "blank_books"]
  }
};

// Function to get all locations in a specific Shard
export function getShardLocations(shardId: string): DetailedLocation[] {
  return Object.values(detailedLocations).filter(loc => loc.shardId === shardId);
}

// Function to get random encounter for a location
export function getRandomEncounter(locationId: string): string | undefined {
  const location = detailedLocations[locationId] || voidLocations[locationId];
  if (!location) return undefined;
  
  // Combine quest hooks and location-specific encounters
  const allEncounters = [...location.questHooks];
  const shardData = shards[location.shardId];
  
  if (shardData) {
    const shardLocation = shardData.majorLocations.find(l => l.id === locationId);
    if (shardLocation?.encounters) {
      allEncounters.push(...shardLocation.encounters);
    }
  }
  
  return allEncounters[Math.floor(Math.random() * allEncounters.length)];
}

// Function to check if locations are connected
export function areLocationsConnected(location1: string, location2: string): boolean {
  const loc1 = detailedLocations[location1] || voidLocations[location1];
  const loc2 = detailedLocations[location2] || voidLocations[location2];
  
  if (!loc1 || !loc2) return false;
  
  // Check direct connections
  if (loc1.connectedLocations.includes(location2) || 
      loc2.connectedLocations.includes(location1)) {
    return true;
  }
  
  // Check if both are in the same Shard
  if (loc1.shardId === loc2.shardId) {
    return true;
  }
  
  // Check void connections
  if (loc1.connectedLocations.includes("all_shards") || 
      loc2.connectedLocations.includes("all_shards")) {
    return true;
  }
  
  return false;
}

// Mapping from intro locations to world locations
export const introToWorldLocationMap: Record<string, string> = {
  cave: "dripping_throne",        // Cave -> Caverndeep's Dripping Throne
  forest: "rootcrown",            // Forest -> Everwood's Rootcrown
  tavern: "grand_bazaar",         // Tavern -> Driftlands' Grand Bazaar (has taverns)
  desert: "mirage_metropolis",    // Desert -> Scorched Expanse's Mirage Metropolis
  ship: "flagship_leviathan",     // Ship -> Endless Fleet's Flagship Leviathan
  mountain: "inverted_summit",    // Mountain -> Frozen Peaks' Inverted Summit
  swamp: "bog_heart",            // Swamp -> Rotlands' Bog Heart
  ruins: "paradox_palace",        // Ruins -> Forgotten Sanctum's Paradox Palace
  dungeon: "central_panopticon",  // Dungeon -> Chainlands' Central Panopticon
  battlefield: "resurrection_circles", // Battlefield -> Crimson Fields' Resurrection Circles
  library: "forbidden_stacks"     // Library -> Athenaeum's Forbidden Stacks
};

// Function to get world location from intro location
export function getWorldLocationFromIntro(introLocationId: string): DetailedLocation | undefined {
  const worldLocationId = introToWorldLocationMap[introLocationId];
  if (!worldLocationId) return undefined;
  
  return detailedLocations[worldLocationId] || voidLocations[worldLocationId];
}

// Function to get locations by environment type
export function getLocationsByEnvironment(environment: string): DetailedLocation[] {
  const allLocations = {...detailedLocations, ...voidLocations};
  return Object.values(allLocations).filter(loc => loc.environment === environment);
}