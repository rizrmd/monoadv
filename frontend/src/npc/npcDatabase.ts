import type { NPC } from "./types";
import { npcManager } from "./npcManager";

// Import all NPC dialogues (to be created)
import { kingSkritchnik } from "./dialogues/caverndeep/kingSkritchnik";
import { glimmer } from "./dialogues/caverndeep/glimmer";
import { grokmar } from "./dialogues/caverndeep/grokmar";
import { sporelord } from "./dialogues/caverndeep/sporelord";

import { queenSilviana } from "./dialogues/everwood/queenSilviana";
import { thornwick } from "./dialogues/everwood/thornwick";
import { cogsworth } from "./dialogues/everwood/cogsworth";
import { sprocket } from "./dialogues/everwood/sprocket";

import { merchantPrinceAvalon } from "./dialogues/driftlands/merchantPrinceAvalon";
import { fingersMcGraw } from "./dialogues/driftlands/fingersMcGraw";

import { sultanOfShadows } from "./dialogues/scorched/sultanOfShadows";
import { ssithra } from "./dialogues/scorched/ssithra";

import { admiralBlackwater } from "./dialogues/fleet/admiralBlackwater";
import { coralSingerAvea } from "./dialogues/fleet/coralSingerAvea";

import { thaneGrimrock } from "./dialogues/frozen/thaneGrimrock";
import { whitefoot } from "./dialogues/frozen/whitefoot";

import { bogWitch } from "./dialogues/rotlands/bogWitch";
import { gulpgut } from "./dialogues/rotlands/gulpgut";

import { manyKings } from "./dialogues/sanctum/manyKings";
import { flux } from "./dialogues/sanctum/flux";

import { theWarden } from "./dialogues/chainlands/theWarden";
import { trusteeMarcus } from "./dialogues/chainlands/trusteeMarcus";

import { eternalChampion } from "./dialogues/crimson/eternalChampion";
import { mercy } from "./dialogues/crimson/mercy";

import { blindLibrarian } from "./dialogues/athenaeum/blindLibrarian";
import { page } from "./dialogues/athenaeum/page";

import { keeperZyx } from "./dialogues/void/keeperZyx";
import { madMolly } from "./dialogues/void/madMolly";
import { merchantOfMoments } from "./dialogues/void/merchantOfMoments";
import { whisper } from "./dialogues/void/whisper";
import { lastWitness } from "./dialogues/void/lastWitness";
import { voidMother } from "./dialogues/void/voidMother";

/**
 * Master list of all NPCs in the game
 */
export const ALL_NPCS: NPC[] = [
  // Caverndeep NPCs
  kingSkritchnik,
  glimmer,
  grokmar,
  sporelord,
  
  // Everwood NPCs
  queenSilviana,
  thornwick,
  cogsworth,
  sprocket,
  
  // Driftlands NPCs
  merchantPrinceAvalon,
  fingersMcGraw,
  
  // Scorched Expanse NPCs
  sultanOfShadows,
  ssithra,
  
  // Endless Fleet NPCs
  admiralBlackwater,
  coralSingerAvea,
  
  // Frozen Peaks NPCs
  thaneGrimrock,
  whitefoot,
  
  // Rotlands NPCs
  bogWitch,
  gulpgut,
  
  // Forgotten Sanctum NPCs
  manyKings,
  flux,
  
  // Chainlands NPCs
  theWarden,
  trusteeMarcus,
  
  // Crimson Fields NPCs
  eternalChampion,
  mercy,
  
  // Athenaeum NPCs
  blindLibrarian,
  page,
  
  // Void NPCs
  keeperZyx,
  madMolly,
  merchantOfMoments,
  whisper,
  lastWitness,
  voidMother,
];

/**
 * NPC Database organized by shard
 */
export const NPC_BY_SHARD: Record<string, NPC[]> = {
  caverndeep: [kingSkritchnik, glimmer, grokmar, sporelord],
  everwood: [queenSilviana, thornwick, cogsworth, sprocket],
  driftlands: [merchantPrinceAvalon, fingersMcGraw],
  scorched_expanse: [sultanOfShadows, ssithra],
  endless_fleet: [admiralBlackwater, coralSingerAvea],
  frozen_peaks: [thaneGrimrock, whitefoot],
  rotlands: [bogWitch, gulpgut],
  forgotten_sanctum: [manyKings, flux],
  chainlands: [theWarden, trusteeMarcus],
  crimson_fields: [eternalChampion, mercy],
  athenaeum: [blindLibrarian, page],
  void: [keeperZyx, madMolly, merchantOfMoments, whisper, lastWitness, voidMother],
};

/**
 * NPC Database organized by location
 */
export const NPC_BY_LOCATION: Record<string, NPC[]> = {
  // Caverndeep
  dripping_throne: [kingSkritchnik, glimmer],
  mushroom_megalopolis: [grokmar, sporelord],
  
  // Everwood  
  rootcrown: [queenSilviana, thornwick],
  gnomengarde: [cogsworth, sprocket],
  
  // Driftlands
  grand_bazaar: [merchantPrinceAvalon, fingersMcGraw],
  
  // Scorched Expanse
  mirage_metropolis: [sultanOfShadows, ssithra],
  
  // Endless Fleet
  flagship_leviathan: [admiralBlackwater, coralSingerAvea],
  
  // Frozen Peaks
  inverted_summit: [thaneGrimrock, whitefoot],
  
  // Rotlands
  bog_heart: [bogWitch, gulpgut],
  
  // Forgotten Sanctum
  paradox_palace: [manyKings, flux],
  
  // Chainlands
  central_panopticon: [theWarden, trusteeMarcus],
  
  // Crimson Fields
  resurrection_circles: [eternalChampion, mercy],
  
  // Athenaeum
  forbidden_stacks: [blindLibrarian, page],
  
  // Void
  waystation_alpha: [keeperZyx, madMolly],
  night_market: [merchantOfMoments, whisper],
  lost_shard: [lastWitness],
  the_confluence: [voidMother],
};

/**
 * Initialize all NPCs in the NPC Manager
 */
export function initializeNPCs(): void {
  ALL_NPCS.forEach(npc => {
    npcManager.registerNPC(npc);
  });
}

/**
 * Get all NPCs that are quest givers
 */
export function getQuestGivers(): NPC[] {
  return ALL_NPCS.filter(npc => npc.questGiver);
}

/**
 * Get all merchant NPCs
 */
export function getMerchantNPCs(): NPC[] {
  return ALL_NPCS.filter(npc => npc.merchant);
}

/**
 * Get all deity NPCs
 */
export function getDeityNPCs(): NPC[] {
  return ALL_NPCS.filter(npc => npc.isDeity);
}

/**
 * Get all unique NPCs (only one exists)
 */
export function getUniqueNPCs(): NPC[] {
  return ALL_NPCS.filter(npc => npc.isUnique);
}

/**
 * Find NPCs by race
 */
export function getNPCsByRace(race: string): NPC[] {
  return ALL_NPCS.filter(npc => npc.race === race);
}

/**
 * Find NPCs by faction
 */
export function getNPCsByFaction(faction: string): NPC[] {
  return ALL_NPCS.filter(npc => npc.faction === faction);
}