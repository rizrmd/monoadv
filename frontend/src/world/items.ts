import { InventoryItem, validateStatEnhancements } from "../store/player";

// Generic consumables given during revival
export const genericConsumables: InventoryItem[] = [
  {
    id: "health_potion",
    name: "Health Potion",
    description: "A red potion that restores vitality. Standard adventurer fare.",
    quantity: 2,
    type: "consumable",
    rarity: "common",
    effects: { hp: 20 },
    usable: true
  },
  {
    id: "mana_potion",
    name: "Mana Potion",
    description: "A blue potion that restores magical energy.",
    quantity: 1,
    type: "consumable",
    rarity: "common",
    effects: { mp: 15 },
    usable: true
  },
  {
    id: "bread_ration",
    name: "Bread Ration",
    description: "Simple bread. Filling and practical.",
    quantity: 3,
    type: "consumable",
    rarity: "common",
    effects: { hp: 5 },
    usable: true
  },
  {
    id: "water_flask",
    name: "Water Flask",
    description: "Clean water in a leather flask.",
    quantity: 1,
    type: "consumable",
    rarity: "common",
    effects: { mp: 5 },
    usable: true
  },
  {
    id: "dried_meat",
    name: "Dried Meat",
    description: "Preserved meat strips. Tough but nourishing. Provides temporary strength boost.",
    quantity: 2,
    type: "consumable",
    rarity: "common",
    effects: { hp: 8, str: 1 },
    usable: true,
    temporaryEffects: {
      type: 'battle_limited',
      battles: 2
    }
  },
  {
    id: "herb_bundle",
    name: "Herb Bundle",
    description: "Common medicinal herbs tied together.",
    quantity: 1,
    type: "consumable",
    rarity: "common",
    effects: { hp: 10 },
    usable: true
  },
  {
    id: "stale_cheese",
    name: "Stale Cheese",
    description: "Hard cheese that's seen better days. Still edible.",
    quantity: 1,
    type: "consumable",
    rarity: "common",
    effects: { hp: 6 },
    usable: true
  },
  {
    id: "small_berry",
    name: "Wild Berries",
    description: "A handful of foraged berries.",
    quantity: 5,
    type: "consumable",
    rarity: "common",
    effects: { hp: 3 },
    usable: true
  }
];

// Location-specific consumables
export const locationConsumables: Record<string, InventoryItem> = {
  cave: {
    id: "glowshroom",
    name: "Cave Glowshroom",
    description: "A bioluminescent mushroom. Eating it might restore health... or cause visions.",
    quantity: 2,
    type: "consumable",
    rarity: "common",
    effects: { hp: 5 },
    usable: true
  },
  
  forest: {
    id: "moonberry",
    name: "Moonberry",
    description: "Silver berries that only grow where the Makers once walked.",
    quantity: 3,
    type: "consumable",
    rarity: "common",
    effects: { mp: 5 },
    usable: true
  },
  
  tavern: {
    id: "blessed_ale",
    name: "Last Drop Ale",
    description: "The tavern's final barrel. Somehow still fresh, as if waiting for you. Provides temporary vitality boost for 30 minutes.",
    quantity: 1,
    type: "consumable",
    rarity: "common",
    effects: { vit: 1, hp: 5 },
    usable: true,
    temporaryEffects: {
      type: 'timed',
      duration: 30
    }
  },
  
  desert: {
    id: "cactus_water",
    name: "Sacred Cactus Water",
    description: "Water from a cactus growing on a dragon's grave. Refreshing and empowering. Vitality boost lasts for 3 battles.",
    quantity: 1,
    type: "consumable",
    rarity: "uncommon",
    effects: { vit: 1, mp: 5 },
    usable: true,
    temporaryEffects: {
      type: 'battle_limited',
      battles: 3
    }
  },
  
  ruins: {
    id: "memory_dust",
    name: "Dust of Remembrance",
    description: "Powder from crumbled Pre-Sundering stone. Might restore lost memories... briefly.",
    quantity: 1,
    type: "consumable",
    rarity: "rare",
    effects: { int: 1, mp: 10 },
    usable: true
  },
  
  swamp: {
    id: "corpsebloom_petal",
    name: "Corpsebloom Petal",
    description: "A flower that grows from death. The Bog Consciousness approves.",
    quantity: 2,
    type: "consumable",
    rarity: "common",
    effects: { hp: -5, mp: 15 }, // Hurts but gives mana
    usable: true
  }
};

// Choice-based item sets
export const choiceItems: Record<string, InventoryItem[]> = {
  // Take the mysterious vial
  take_vial: [
    {
      id: "mysterious_vial",
      name: "Mysterious Vial",
      description: "A glowing vial of unknown liquid. Could be helpful... or harmful.",
      quantity: 1,
      type: "consumable",
      rarity: "uncommon",
      effects: { hp: Math.random() > 0.5 ? 25 : -10, mp: 15 },
      usable: true
    },
    {
      id: "health_potion",
      name: "Health Potion",
      description: "A red potion that restores vitality.",
      quantity: 1,
      type: "consumable",
      rarity: "common",
      effects: { hp: 20 },
      usable: true
    }
  ],
  // Search the area carefully
  search_area: [
    {
      id: "herb_bundle",
      name: "Herb Bundle",
      description: "Common medicinal herbs tied together.",
      quantity: 2,
      type: "consumable",
      rarity: "common",
      effects: { hp: 10 },
      usable: true
    },
    {
      id: "bread_ration",
      name: "Bread Ration",
      description: "Simple bread. Filling and practical.",
      quantity: 3,
      type: "consumable",
      rarity: "common",
      effects: { hp: 5 },
      usable: true
    },
    {
      id: "water_flask",
      name: "Water Flask",
      description: "Clean water in a leather flask.",
      quantity: 2,
      type: "consumable",
      rarity: "common",
      effects: { mp: 5 },
      usable: true
    }
  ],
  // Check your pockets
  check_pockets: [
    {
      id: "small_coin_pouch",
      name: "Small Coin Pouch",
      description: "A few coins jingle inside. Not much, but it's something.",
      quantity: 1,
      type: "misc",
      rarity: "common",
      effects: { gold: 10 },
      usable: true
    },
    {
      id: "dried_meat",
      name: "Dried Meat",
      description: "Preserved meat strips. Tough but nourishing.",
      quantity: 2,
      type: "consumable",
      rarity: "common",
      effects: { hp: 8 },
      usable: true
    }
  ],
  // Follow the light
  follow_light: [
    {
      id: "glowing_mushroom",
      name: "Glowing Mushroom",
      description: "A bioluminescent fungus. Edible and mildly magical.",
      quantity: 3,
      type: "consumable",
      rarity: "uncommon",
      effects: { mp: 10, hp: 5 },
      usable: true
    },
    {
      id: "mana_potion",
      name: "Mana Potion",
      description: "A blue potion that restores magical energy.",
      quantity: 1,
      type: "consumable",
      rarity: "common",
      effects: { mp: 15 },
      usable: true
    }
  ],
  // Listen to the whispers
  listen_whispers: [
    {
      id: "memory_shard",
      name: "Memory Shard",
      description: "A fragment of crystallized memory. Whose memory is it?",
      quantity: 1,
      type: "consumable",
      rarity: "rare",
      effects: { int: 1, mp: 20 },
      usable: true
    },
    {
      id: "mind_herb",
      name: "Mind-Clearing Herb",
      description: "An herb that sharpens mental focus.",
      quantity: 2,
      type: "consumable",
      rarity: "uncommon",
      effects: { int: 1, mp: 5 },
      usable: true
    }
  ],
  // Trust your instincts
  trust_instincts: [
    {
      id: "survival_kit",
      name: "Basic Survival Kit",
      description: "Everything you need: food, water, and medicine.",
      quantity: 1,
      type: "consumable",
      rarity: "common",
      effects: { hp: 15 },
      usable: true
    },
    {
      id: "wild_berries",
      name: "Wild Berries",
      description: "A handful of foraged berries.",
      quantity: 5,
      type: "consumable",
      rarity: "common",
      effects: { hp: 3 },
      usable: true
    },
    {
      id: "rope_bundle",
      name: "Rope Bundle",
      description: "Sturdy rope. Always useful.",
      quantity: 1,
      type: "misc",
      rarity: "common",
      usable: false
    }
  ]
};

// Get starter items for a character based on their choice
export function getStarterItems(race: string, location: string, choice?: string): InventoryItem[] {
  const items: InventoryItem[] = [];
  
  // If a choice was made, give those items
  if (choice && choiceItems[choice]) {
    items.push(...choiceItems[choice].map(item => validateStatEnhancements({ ...item })));
  } else {
    // Default: give 2-3 random generic consumables
    const shuffled = [...genericConsumables].sort(() => Math.random() - 0.5);
    const numItems = Math.floor(Math.random() * 2) + 2; // 2 or 3 items
    
    for (let i = 0; i < numItems && i < shuffled.length; i++) {
      items.push(validateStatEnhancements({ ...shuffled[i] }));
    }
  }
  
  // Add location-specific consumable if it exists
  const locationItem = locationConsumables[location];
  if (locationItem && !choice) { // Don't add location item if player made a choice
    items.push(validateStatEnhancements({ ...locationItem }));
  }
  
  return items;
}