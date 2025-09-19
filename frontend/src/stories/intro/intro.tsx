import React from "react";
import type {
  ChoiceConfig,
  StoryNode,
} from "../../components/story/StoryNavigator";
import { player } from "../../store/player";
import { statStory } from "./stats";

const intros = [
  {
    id: "cave",
    text: `\
You wake in a damp cave. [jsx:hp_display] A clear puddle below shows your reflection - [gender] [race]. 

Nearby lies equipment scattered about. Taking [equipment], water drips steadily from stalactites above.`,
    jsx: {
      hp_display: React.createElement(
        "span",
        {
          className: "text-red-500 font-bold",
        },
        `[HP: ${player.bar.hp}/${100}]`
      ),
    },
    gender_race: {
      "a female": ["orc", "goblin", "troll", "kobold"],
      "a male": ["orc", "goblin", "troll", "kobold"],
    },
  },
  {
    id: "forest",
    text: `\
You awaken beneath ancient trees, sunlight filtering through the canopy. [jsx:status_display] You see yourself in a forest stream - [gender] [race].

Taking [equipment] from the mossy ground nearby.`,
    jsx: {
      status_display: React.createElement(
        "span",
        {
          className: "inline-flex gap-3",
        },
        [
          React.createElement(
            "span",
            {
              key: "hp",
              className: "text-red-500 font-bold",
            },
            `HP: ${player.bar.hp}`
          ),
          React.createElement(
            "span",
            {
              key: "mp",
              className: "text-blue-500 font-bold",
            },
            `MP: ${player.bar.mp}`
          ),
        ]
      ),
    },
    gender_race: {
      "a female": ["elf", "human", "halfling", "gnome"],
      "a male": ["elf", "human", "halfling", "gnome"],
    },
  },
  {
    id: "tavern",
    text: `\
You regain consciousness on a tavern floor, the smell of ale thick in the air. A broken mirror shows [gender] [race].

Taking [equipment] from the floor. The morning sun streams through dusty windows.`,
    gender_race: {
      "a female": ["dwarf", "human", "halfling", "half-orc"],
      "a male": ["dwarf", "human", "halfling", "half-orc"],
    },
  },
  {
    id: "desert",
    text: `\
You open your eyes to endless dunes. Your reflection shimmers in the heat - [gender] [race].

Taking [equipment] half-buried in the sand. The sun beats down mercilessly.`,
    gender_race: {
      "a female": ["human", "lizardfolk", "dragonborn", "tiefling"],
      "a male": ["human", "lizardfolk", "dragonborn", "tiefling"],
    },
  },
  {
    id: "ship",
    text: `\
You wake to the sound of waves against wood. A water barrel reflects [gender] [race].

Taking [equipment] sliding across the deck. Seagulls cry overhead.`,
    gender_race: {
      "a female": ["human", "elf", "merfolk", "triton"],
      "a male": ["human", "elf", "merfolk", "triton"],
    },
  },
  {
    id: "mountain",
    text: `\
You awaken on a snowy mountain peak. Ice crystals form your reflection - [gender] [race].

Taking [equipment] from the snow. The wind howls around you.`,
    gender_race: {
      "a female": ["dwarf", "goliath", "yeti", "human"],
      "a male": ["dwarf", "goliath", "yeti", "human"],
    },
  },
  {
    id: "swamp",
    text: `\
You come to in murky wetlands. The dark water mirrors [gender] [race].

Taking [equipment] from a mossy log. Insects buzz in the humid air.`,
    gender_race: {
      "a female": ["lizardfolk", "goblin", "bullywug", "witch-kin"],
      "a male": ["lizardfolk", "goblin", "bullywug", "swamp-kin"],
    },
  },
  {
    id: "ruins",
    text: `\
You wake among ancient stone ruins. A polished marble surface shows [gender] [race].

Taking [equipment] by the pillar. Vines creep through the stonework.`,
    gender_race: {
      "a female": ["elf", "human", "warforged", "changeling"],
      "a male": ["elf", "human", "warforged", "changeling"],
    },
  },
  {
    id: "dungeon",
    text: `\
You regain consciousness in a dark dungeon cell. A metal plate on the floor reflects [gender] [race].

Taking [equipment] from the corner. Chains rattle in the distance.`,
    gender_race: {
      "a female": ["human", "half-orc", "tiefling", "goblin"],
      "a male": ["human", "half-orc", "tiefling", "goblin"],
    },
  },
  {
    id: "battlefield",
    text: `\
You wake on a blood-soaked battlefield. A broken shield shows [gender] [race].

Taking [equipment] scattered nearby. Crows circle overhead.`,
    gender_race: {
      "a female": ["orc", "human", "dwarf", "dragonborn"],
      "a male": ["orc", "human", "dwarf", "dragonborn"],
    },
  },
  {
    id: "library",
    text: `\
You come to surrounded by towering bookshelves. A crystal orb reflects [gender] [race].

Taking [equipment] from the desk. Dust motes dance in the candlelight.`,
    gender_race: {
      "a female": ["elf", "gnome", "human", "tiefling"],
      "a male": ["elf", "gnome", "human", "tiefling"],
    },
  },
];

const getRandomIntro = () => {
  const selectedIntro = intros[Math.floor(Math.random() * intros.length)];
  // Only set location if it's empty (new game)
  if (!player.location) {
    player.location = selectedIntro.id;
  }
  // Find the intro that matches the current location
  return intros.find((intro) => intro.id === player.location) || selectedIntro;
};

export const introStory: StoryNode = {
  get id() {
    const intro = getRandomIntro();
    return intro.id;
  },
  get text() {
    const intro = getRandomIntro();
    return intro.text;
  },
  get jsx() {
    const intro = getRandomIntro();
    return intro.jsx || {};
  },
  choices: {
    gender: (): ChoiceConfig => {
      const intro = getRandomIntro();
      // Extract unique genders from gender_race
      const genders = Object.keys(intro.gender_race);
      return {
        variant: "text" as const,
        list: genders,
      };
    },
    race: (existingChoices): ChoiceConfig => {
      const intro = getRandomIntro();
      // Get races based on selected gender
      const selectedGender = existingChoices.gender || "";
      const races =
        selectedGender in intro.gender_race
          ? intro.gender_race[selectedGender as keyof typeof intro.gender_race]
          : [];
      return {
        variant: "text" as const,
        list: races,
      };
    },
    equipment: (): ChoiceConfig => {
      return {
        variant: "text" as const,
        list: [],
      };
    },
  },
  next: (choices) => {
    player.race = choices.race;
    player.gender = choices.gender;

    // Initialize player stats
    player.bar.hp = 75;
    player.bar.mp = 30;
    player.stats.int = 12;
    player.stats.agi = 8;
    player.stats.str = 15;
    player.stats.luck = 10;
    player.stats.charm = 6;
    player.stats.vit = 10;

    // Initialize inventory if not exists (items will be added during inner monologue)
    if (!player.inventory) {
      player.inventory = [];
    }

    // Navigate directly to stats
    return statStory();
  },
};
