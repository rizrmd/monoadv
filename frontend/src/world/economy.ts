export interface Currency {
  id: string;
  name: string;
  description: string;
  symbol: string;
  baseValue: number; // Value in Shard Crystals
  acceptedIn: string[]; // Shard IDs
  physical: boolean;
  special?: string; // Special properties
}

export interface TradeGood {
  id: string;
  name: string;
  description: string;
  category: "raw" | "crafted" | "magical" | "information" | "service";
  origin: string[]; // Shard IDs where it's produced
  basePrice: number; // In Shard Crystals
  rarity: "common" | "uncommon" | "rare" | "legendary" | "unique";
  illegal?: string[]; // Shard IDs where it's banned
  effects?: string[];
}

export interface Market {
  id: string;
  name: string;
  location: string; // Location ID
  type: "open" | "black" | "exclusive" | "traveling";
  goods: string[]; // Trade good IDs
  priceModifier: number; // Multiplier for base prices
  specialRules?: string[];
}

export interface EconomicSystem {
  name: string;
  description: string;
  primaryCurrency: string;
  tradeMethods: string[];
  regulations: string[];
  blackMarket?: boolean;
}

// Currencies of the Shattered Realms
export const currencies: Record<string, Currency> = {
  shard_crystal: {
    id: "shard_crystal",
    name: "Shard Crystal",
    description: "Crystallized energy from the Sundering, accepted everywhere as the universal currency.",
    symbol: "◈",
    baseValue: 1,
    acceptedIn: ["all"],
    physical: true,
    special: "Can be used to power magical devices"
  },

  memory_pearl: {
    id: "memory_pearl",
    name: "Memory Pearl",
    description: "Crystallized memories that can be experienced by others, highly valued for their content.",
    symbol: "⦿",
    baseValue: 10,
    acceptedIn: ["athenaeum", "forgotten_sanctum", "driftlands"],
    physical: true,
    special: "Contains experiential value beyond monetary"
  },

  blood_coin: {
    id: "blood_coin",
    name: "Blood Coin",
    description: "Currency of the Crimson Fields, minted from crystallized warrior blood.",
    symbol: "☠",
    baseValue: 5,
    acceptedIn: ["crimson_fields", "chainlands", "caverndeep"],
    physical: true,
    special: "Each coin represents a death in battle"
  },

  void_token: {
    id: "void_token",
    name: "Void Token",
    description: "Unstable currency that exists partially in void space, used for illegal trades.",
    symbol: "◯",
    baseValue: 20,
    acceptedIn: ["night_market", "waystation_alpha"],
    physical: false,
    special: "Can phase in and out of reality"
  },

  time_shard: {
    id: "time_shard",
    name: "Time Shard",
    description: "Fragments of frozen time from the Everwood, contains moments that can be relived.",
    symbol: "⧗",
    baseValue: 50,
    acceptedIn: ["everwood", "forgotten_sanctum", "frozen_peaks"],
    physical: true,
    special: "Can slow or speed up local time when broken"
  },

  soul_contract: {
    id: "soul_contract",
    name: "Soul Contract",
    description: "Binding agreements that use souls as collateral, enforced by reality itself.",
    symbol: "☄",
    baseValue: 1000,
    acceptedIn: ["scorched_expanse", "rotlands", "chainlands"],
    physical: false,
    special: "Cannot be broken without destroying the soul"
  },

  trade_credit: {
    id: "trade_credit",
    name: "Trade Credit",
    description: "Digital currency managed by the Merchant Covenant, backed by trade goods.",
    symbol: "₮",
    baseValue: 1,
    acceptedIn: ["driftlands", "endless_fleet", "grand_bazaar"],
    physical: false,
    special: "Tracked by Covenant, can be frozen"
  },

  life_essence: {
    id: "life_essence",
    name: "Life Essence",
    description: "Raw life force extracted and bottled, used in the Rotlands as currency.",
    symbol: "♥",
    baseValue: 30,
    acceptedIn: ["rotlands", "crimson_fields"],
    physical: true,
    special: "Can extend life or animate dead"
  }
};

// Trade Goods of the Shattered Realms
export const tradeGoods: Record<string, TradeGood> = {
  // Raw Materials
  deep_crystal: {
    id: "deep_crystal",
    name: "Deep Crystal",
    description: "Rare crystals mined from Caverndeep's lowest levels, excellent magic conductors.",
    category: "raw",
    origin: ["caverndeep"],
    basePrice: 100,
    rarity: "rare",
    effects: ["Enhances magical items", "Stores spells"]
  },

  starwood: {
    id: "starwood",
    name: "Starwood",
    description: "Wood from Everwood's time-touched trees, doesn't age or decay.",
    category: "raw",
    origin: ["everwood"],
    basePrice: 50,
    rarity: "uncommon",
    effects: ["Time-resistant", "Self-repairing"]
  },

  glass_sand: {
    id: "glass_sand",
    name: "Glass Sand",
    description: "Pre-melted sand from the Scorched Expanse, forms instant glass when cooled.",
    category: "raw",
    origin: ["scorched_expanse"],
    basePrice: 20,
    rarity: "common",
    effects: ["Creates unbreakable glass", "Holds heat indefinitely"]
  },

  void_ore: {
    id: "void_ore",
    name: "Void Ore",
    description: "Metal that exists partially in void space, used for legendary weapons.",
    category: "raw",
    origin: ["waystation_alpha"],
    basePrice: 500,
    rarity: "legendary",
    illegal: ["shard_council_territories"],
    effects: ["Phases through armor", "Cuts reality"]
  },

  // Crafted Goods
  memory_bottle: {
    id: "memory_bottle",
    name: "Memory Bottle",
    description: "Extracted and preserved memories that can be experienced by drinking.",
    category: "crafted",
    origin: ["athenaeum", "forgotten_sanctum"],
    basePrice: 75,
    rarity: "uncommon",
    effects: ["Gain temporary skills", "Experience another's life"]
  },

  resurrection_draught: {
    id: "resurrection_draught",
    name: "Resurrection Draught",
    description: "Potion brewed from Crimson Fields battle-blood, brings back the recently dead.",
    category: "crafted",
    origin: ["crimson_fields"],
    basePrice: 1000,
    rarity: "rare",
    illegal: ["athenaeum", "everwood"],
    effects: ["Resurrects within 1 hour of death", "User returns changed"]
  },

  gravity_anchor: {
    id: "gravity_anchor",
    name: "Gravity Anchor",
    description: "Device that stabilizes local gravity, essential for Driftlands construction.",
    category: "crafted",
    origin: ["driftlands", "frozen_peaks"],
    basePrice: 200,
    rarity: "uncommon",
    effects: ["Prevents gravity shifts", "Can reverse gravity locally"]
  },

  // Magical Items
  shard_compass: {
    id: "shard_compass",
    name: "Shard Compass",
    description: "Points toward the nearest Shard entrance, essential for void walkers.",
    category: "magical",
    origin: ["forgotten_sanctum"],
    basePrice: 300,
    rarity: "rare",
    effects: ["Never get lost in void", "Detects Shard boundaries"]
  },

  time_bottle: {
    id: "time_bottle",
    name: "Time Bottle",
    description: "Contains compressed time that can be released to speed up or slow down local time.",
    category: "magical",
    origin: ["everwood"],
    basePrice: 400,
    rarity: "rare",
    illegal: ["chainlands"],
    effects: ["Alter time flow", "Age or restore objects"]
  },

  soul_gem: {
    id: "soul_gem",
    name: "Soul Gem",
    description: "Crystal containing a trapped soul, used for powerful magic or resurrection.",
    category: "magical",
    origin: ["scorched_expanse", "rotlands"],
    basePrice: 2000,
    rarity: "legendary",
    illegal: ["everwood", "driftlands", "athenaeum"],
    effects: ["Power major rituals", "Transfer consciousness"]
  },

  // Information
  void_map: {
    id: "void_map",
    name: "Void Map",
    description: "Charts safe paths through the void between specific Shards.",
    category: "information",
    origin: ["waystation_alpha"],
    basePrice: 150,
    rarity: "uncommon",
    effects: ["Safe void travel", "Avoid void predators"]
  },

  true_history: {
    id: "true_history",
    name: "True History",
    description: "Uncorrupted account of events before the Sundering.",
    category: "information",
    origin: ["athenaeum", "frozen_peaks"],
    basePrice: 500,
    rarity: "rare",
    illegal: ["warden_authority_controlled"],
    effects: ["Learn forbidden truth", "Understand the Sundering"]
  },

  faction_secrets: {
    id: "faction_secrets",
    name: "Faction Secrets",
    description: "Classified information about major faction plans and weaknesses.",
    category: "information",
    origin: ["night_market"],
    basePrice: 1000,
    rarity: "rare",
    illegal: ["all_official_territories"],
    effects: ["Blackmail material", "Strategic advantage"]
  },

  // Services
  void_passage: {
    id: "void_passage",
    name: "Void Passage",
    description: "Safe escort through the void between Shards by professional guide.",
    category: "service",
    origin: ["waystation_alpha"],
    basePrice: 100,
    rarity: "common",
    effects: ["Guaranteed safe arrival", "Void madness protection"]
  },

  memory_extraction: {
    id: "memory_extraction",
    name: "Memory Extraction",
    description: "Professional removal of specific memories, clean and precise.",
    category: "service",
    origin: ["athenaeum", "night_market"],
    basePrice: 200,
    rarity: "uncommon",
    effects: ["Remove trauma", "Hide secrets", "Forget pain"]
  },

  identity_change: {
    id: "identity_change",
    name: "Identity Change",
    description: "Complete identity overhaul including appearance, documents, and history.",
    category: "service",
    origin: ["chainlands", "driftlands"],
    basePrice: 500,
    rarity: "rare",
    illegal: ["shard_council_territories"],
    effects: ["New identity", "Escape past", "Untraceable"]
  }
};

// Markets and Trade Centers
export const markets: Record<string, Market> = {
  grand_bazaar: {
    id: "grand_bazaar",
    name: "The Grand Bazaar",
    location: "grand_bazaar",
    type: "open",
    goods: ["starwood", "glass_sand", "memory_bottle", "gravity_anchor", "trade_credit"],
    priceModifier: 1.0,
    specialRules: ["Covenant controlled", "No weapons", "Memory verification required"]
  },

  night_market: {
    id: "night_market",
    name: "The Night Market",
    location: "night_market",
    type: "traveling",
    goods: ["void_ore", "soul_gem", "faction_secrets", "identity_change", "void_token"],
    priceModifier: 1.5,
    specialRules: ["Appears randomly", "No questions asked", "Void currency preferred"]
  },

  blood_market: {
    id: "blood_market",
    name: "Blood Market",
    location: "bone_hill",
    type: "black",
    goods: ["resurrection_draught", "soul_gem", "blood_coin", "life_essence"],
    priceModifier: 2.0,
    specialRules: ["Combat trials for discount", "Blood payment accepted", "Death is temporary"]
  },

  memory_exchange: {
    id: "memory_exchange",
    name: "Memory Exchange",
    location: "the_index",
    type: "exclusive",
    goods: ["memory_bottle", "memory_pearl", "true_history", "memory_extraction"],
    priceModifier: 1.2,
    specialRules: ["Memories as currency", "Knowledge verification", "Forgetting booth available"]
  },

  void_station_market: {
    id: "void_station_market",
    name: "Void Station Market",
    location: "waystation_alpha",
    type: "open",
    goods: ["void_map", "shard_compass", "void_passage", "void_ore"],
    priceModifier: 1.3,
    specialRules: ["All currencies accepted", "Void walker discounts", "Emergency supplies priority"]
  }
};

// Economic Systems by Shard
export const shardEconomies: Record<string, EconomicSystem> = {
  caverndeep: {
    name: "Crystal Economy",
    description: "Based on mining and crystal extraction, with tribal bartering.",
    primaryCurrency: "shard_crystal",
    tradeMethods: ["Barter", "Crystal exchange", "Strength challenges"],
    regulations: ["Mining rights by combat", "Tribal leader approval", "Crystal quality standards"],
    blackMarket: true
  },

  everwood: {
    name: "Time Commerce",
    description: "Trade based on temporal goods and memory preservation.",
    primaryCurrency: "time_shard",
    tradeMethods: ["Time banking", "Memory trading", "Seasonal contracts"],
    regulations: ["No paradox items", "Temporal inspection", "Memory authenticity"],
    blackMarket: false
  },

  driftlands: {
    name: "Free Market",
    description: "Unregulated capitalism controlled by Merchant Covenant.",
    primaryCurrency: "trade_credit",
    tradeMethods: ["Credit systems", "Futures trading", "Corporate contracts"],
    regulations: ["Covenant membership", "Trade licenses", "Anti-monopoly laws (ignored)"],
    blackMarket: true
  },

  scorched_expanse: {
    name: "Prophecy Trade",
    description: "Economy based on future predictions and glass crafting.",
    primaryCurrency: "shard_crystal",
    tradeMethods: ["Future contracts", "Vision trading", "Glass bartering"],
    regulations: ["Prophecy verification", "Sultan's tax", "Mirage market rules"],
    blackMarket: true
  },

  endless_fleet: {
    name: "Maritime Trade",
    description: "Ship-based economy with complex naval trade routes.",
    primaryCurrency: "trade_credit",
    tradeMethods: ["Ship shares", "Cargo contracts", "Salvage rights"],
    regulations: ["Admiral's law", "Naval inspection", "Anti-piracy measures"],
    blackMarket: true
  },

  frozen_peaks: {
    name: "Gravity Mining",
    description: "Resource extraction using gravity manipulation.",
    primaryCurrency: "shard_crystal",
    tradeMethods: ["Gravity lifting", "Ice preservation", "Memory freezing"],
    regulations: ["Altitude permits", "Gravity licenses", "Ice harvesting quotas"],
    blackMarket: false
  },

  rotlands: {
    name: "Death Economy",
    description: "Trade in death, decay, and renewal cycles.",
    primaryCurrency: "life_essence",
    tradeMethods: ["Life exchange", "Death contracts", "Renewal cycles"],
    regulations: ["Bog approval", "Decay permits", "Renewal certification"],
    blackMarket: true
  },

  forgotten_sanctum: {
    name: "Temporal Commerce",
    description: "Paradox-based economy with multiple timeline trades.",
    primaryCurrency: "memory_pearl",
    tradeMethods: ["Timeline arbitrage", "Paradox trading", "Tech-magic fusion"],
    regulations: ["Temporal stability", "Paradox prevention", "Timeline authentication"],
    blackMarket: false
  },

  chainlands: {
    name: "Prison Economy",
    description: "Controlled economy based on labor and contraband.",
    primaryCurrency: "blood_coin",
    tradeMethods: ["Labor exchange", "Contraband smuggling", "Freedom contracts"],
    regulations: ["Warden control", "Contraband laws", "Labor quotas"],
    blackMarket: true
  },

  crimson_fields: {
    name: "War Economy",
    description: "Military-industrial complex based on eternal conflict.",
    primaryCurrency: "blood_coin",
    tradeMethods: ["Combat wagers", "Victory spoils", "Mercenary contracts"],
    regulations: ["Combat rules", "Spoils division", "Resurrection fees"],
    blackMarket: false
  },

  athenaeum: {
    name: "Knowledge Economy",
    description: "Information and memory as primary trade goods.",
    primaryCurrency: "memory_pearl",
    tradeMethods: ["Knowledge barter", "Memory banking", "Information futures"],
    regulations: ["Forbidden knowledge laws", "Memory verification", "Copyright eternal"],
    blackMarket: true
  }
};

// Economic functions
export function calculatePrice(
  goodId: string,
  marketId: string,
  quantity: number = 1
): number {
  const good = tradeGoods[goodId];
  const market = markets[marketId];
  
  if (!good || !market) return 0;
  
  let price = good.basePrice * market.priceModifier * quantity;
  
  // Rarity multipliers
  const rarityMultipliers: Record<string, number> = {
    common: 1,
    uncommon: 1.5,
    rare: 3,
    legendary: 10,
    unique: 100
  };
  
  price *= rarityMultipliers[good.rarity];
  
  // Illegal goods cost more
  if (good.illegal && market.type === "black") {
    price *= 2;
  }
  
  return Math.round(price);
}

export function canTrade(
  currencyId: string,
  shardId: string
): boolean {
  const currency = currencies[currencyId];
  if (!currency) return false;
  
  return currency.acceptedIn.includes("all") || 
         currency.acceptedIn.includes(shardId);
}

export function getMarketsByGood(goodId: string): Market[] {
  return Object.values(markets).filter(market => 
    market.goods.includes(goodId)
  );
}

export function getGoodsByOrigin(shardId: string): TradeGood[] {
  return Object.values(tradeGoods).filter(good =>
    good.origin.includes(shardId)
  );
}

export function isGoodIllegal(goodId: string, shardId: string): boolean {
  const good = tradeGoods[goodId];
  if (!good) return false;
  
  return good.illegal?.includes(shardId) || 
         good.illegal?.includes("all_official_territories") || false;
}