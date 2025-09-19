// This file creates all remaining NPCs temporarily
// Individual dialogue files will be created as needed

import { createSimpleNPC } from "./createSimpleNPC";

// Fleet NPCs
export const admiralBlackwater = createSimpleNPC(
  "admiral_blackwater", "Admiral Blackwater", "human", "Fleet Commander",
  "Descendant of original captain", "flagship_leviathan", "endless_fleet",
  "Welcome aboard the Leviathan! We've been sailing these cursed waters for generations. The sea is our home now.", true
);

export const coralSingerAvea = createSimpleNPC(
  "coral_singer_avea", "Coral-Singer Avea", "merfolk", "Deep Ambassador",
  "Liaison with underwater cities", "flagship_leviathan", "endless_fleet",
  "The depths sing to me of your arrival. The ocean kingdoms watch the surface with interest.", true
);

// Frozen NPCs
export const thaneGrimrock = createSimpleNPC(
  "thane_grimrock", "Thane Grimrock", "goliath", "Mountain Lord",
  "Master of gravity manipulation", "inverted_summit", "frozen_peaks",
  "Welcome to the Inverted Summit, where up is down and down is death. Gravity obeys me here.", true
);

export const whitefoot = createSimpleNPC(
  "whitefoot", "Whitefoot", "yeti", "Sacred Guardian",
  "Protects ancient mountain secrets", "inverted_summit", "frozen_peaks",
  "*growls* You trespass on sacred ground. The mountain spirits are watching.", false
);

// Rotlands NPCs
export const bogWitch = createSimpleNPC(
  "bog_witch", "The Bog Witch", "witch-kin", "Heart Speaker",
  "Translates the swamp's will", "bog_heart", "rotlands",
  "The swamp speaks through me, child. It knows why you've come. It knows everything.", true
);

export const gulpgut = createSimpleNPC(
  "gulpgut", "Gulpgut", "bullywug", "Bog Priest",
  "Worships the living swamp", "bog_heart", "rotlands",
  "*croaks* The great swamp provides! All hail the eternal decay and rebirth!", false
);

// Sanctum NPCs
export const manyKings = createSimpleNPC(
  "many_kings", "The Many Kings", "human", "Temporal Rulers",
  "All versions of the same king from different timelines", "paradox_palace", "forgotten_sanctum",
  "We are/were/will be king. Choose your timeline carefully, visitor.", true
);

export const flux = createSimpleNPC(
  "flux", "Flux", "changeling", "Timeline Navigator",
  "Exists in all timelines at once", "paradox_palace", "forgotten_sanctum",
  "I've seen you before. Or will see you. Time is a circle here. Need a guide through the paradox?", true
);

// Chainlands NPCs
export const theWarden = createSimpleNPC(
  "the_warden", "The Warden", "unknown", "Prison Overseer",
  "Never seen, always watching", "central_panopticon", "chainlands",
  "*A voice echoes from everywhere and nowhere* You are observed. Behavior noted. Judgment pending.", false
);

export const trusteeMarcus = createSimpleNPC(
  "trustee_marcus", "Trustee Marcus", "half-orc", "Prisoner Leader",
  "Earned privileges through decades of imprisonment", "central_panopticon", "chainlands",
  "Twenty years I've been here. Learned all the rules, written and unwritten. You want to survive? Listen close.", true
);

// Crimson NPCs
export const eternalChampion = createSimpleNPC(
  "eternal_champion", "The Eternal Champion", "dragonborn", "Undefeated Warrior",
  "Has died 10,000 times and still fights", "resurrection_circles", "crimson_fields",
  "Death is but a doorway. I've walked through it countless times. Tomorrow, we fight again.", true
);

export const mercy = createSimpleNPC(
  "mercy", "Mercy", "human", "Combat Medic",
  "Tries to save those who wish to truly die", "resurrection_circles", "crimson_fields",
  "Not everyone wants to rise again. Some souls deserve rest. I help them find it.", true
);

// Athenaeum NPCs
export const blindLibrarian = createSimpleNPC(
  "blind_librarian", "The Blind Librarian", "elf", "Forbidden Knowledge Keeper",
  "Blinded himself to safely handle dangerous books", "forbidden_stacks", "athenaeum",
  "I see more without eyes than I ever did with them. The dangerous books whisper to me. What knowledge do you seek?", true
);

export const page = createSimpleNPC(
  "page", "Page", "living_book", "Sentient Encyclopedia",
  "A book that gained consciousness", "forbidden_stacks", "athenaeum",
  "*Pages rustle* I am knowledge given form. Ask, and I shall reveal what is written within me.", false
);

// Void NPCs
export const keeperZyx = createSimpleNPC(
  "keeper_zyx", "Keeper Zyx", "warforged", "Station Master",
  "Ancient construct who maintains the waystation", "waystation_alpha", "void",
  "STATION OPERATIONAL. VOID STORMS MINIMAL. YOU REQUIRE PASSAGE BETWEEN SHARDS?", true
);

export const madMolly = createSimpleNPC(
  "mad_molly", "Mad Molly", "human", "Void Guide",
  "Insane but reliable guide through void paths", "waystation_alpha", "void",
  "Hehehehe! The void whispers such funny things! Want to know the safe paths? I've walked them all! Lost a few minds along the way!", true
);

export const merchantOfMoments = createSimpleNPC(
  "merchant_of_moments", "The Merchant of Moments", "changeling", "Memory Trader",
  "Buys and sells memories like commodities", "night_market", "void",
  "Memories for sale! First kisses, childhood summers, moments of victory! What do you wish to buy... or sell?", true
);

export const whisper = createSimpleNPC(
  "whisper", "Whisper", "tiefling", "Black Market Dealer",
  "Trades in items banned across all Shards", "night_market", "void",
  "*speaks softly* The forbidden, the illegal, the impossible... I deal in what others fear to touch. Interested?", true
);

export const lastWitness = createSimpleNPC(
  "last_witness", "The Last Witness", "ancient_elf", "Keeper of Truth",
  "Only survivor who remembers the Sundering", "lost_shard", "void",
  "I remember... I remember it all. The world before. The moment of breaking. The screams of reality itself. Do you truly wish to know?", true
);

export const voidMother = createSimpleNPC(
  "void_mother", "The Void Mother", "deity", "Goddess of the Between",
  "Divine entity of the spaces between reality", "the_confluence", "void",
  "MY CHILD... YOU SWIM IN MY EMBRACE... ALL COMES FROM NOTHING... ALL RETURNS TO NOTHING... WHAT DO YOU OFFER THE VOID?", false
);