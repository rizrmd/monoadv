export interface LocationModifier {
  hpMod: number;
  mpMod: number;
  text: string;
}

export const getLocationModifiers = (location: string): LocationModifier => {
  const locationMods: Record<string, LocationModifier> = {
    cave: {
      hpMod: -10,
      mpMod: 0,
      text: "The damp cave has left you feeling slightly weakened.",
    },
    forest: {
      hpMod: 0,
      mpMod: 10,
      text: "The ancient forest's magic flows through you.",
    },
    tavern: {
      hpMod: -5,
      mpMod: -5,
      text: "Your hangover affects both body and mind.",
    },
    desert: {
      hpMod: -15,
      mpMod: 0,
      text: "The scorching heat has drained your vitality.",
    },
    ship: { hpMod: 0, mpMod: 0, text: "The sea breeze keeps you balanced." },
    mountain: {
      hpMod: -5,
      mpMod: 15,
      text: "The thin air sharpens your magical senses.",
    },
    swamp: {
      hpMod: -10,
      mpMod: 5,
      text: "The humid swamp air makes you sluggish but magically attuned.",
    },
    ruins: {
      hpMod: 0,
      mpMod: 20,
      text: "Ancient magical energies surge through the ruins.",
    },
    dungeon: {
      hpMod: -10,
      mpMod: -10,
      text: "The oppressive dungeon atmosphere weakens you.",
    },
    battlefield: {
      hpMod: -20,
      mpMod: 0,
      text: "The aftermath of battle has left you wounded.",
    },
    library: {
      hpMod: 0,
      mpMod: 25,
      text: "The accumulated knowledge enhances your magical abilities.",
    },
  };

  return locationMods[location] || { hpMod: 0, mpMod: 0, text: "" };
};