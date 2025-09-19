import { player } from "../../store/player";
import { getStarterItems } from "../../world/items";

export const getRevivalScenario = (location: string, race: string): string => {
  const scenarios: Record<string, Record<string, string>> = {
    cave: {
      orc: "You wake as an orc in a dark cave. Goblin voices echo ahead.",
      goblin: "You wake as a goblin in familiar tunnels. Other goblins approach.",
      troll: "You wake as a troll. The cave shakes - something big is coming.",
      kobold: "You wake as a kobold. Dragon roars echo from deeper caves.",
      default: "You wake in a dark cave. Footsteps approach.",
    },
    forest: {
      elf: "You wake as an elf in ancient woods. Bandits camp nearby.",
      human: "You wake as a human in the forest. Wolves circle you.",
      halfling: "You wake as a halfling. Something rustles in the bushes.",
      gnome: "You wake as a gnome. Mechanical traps activate around you.",
      default: "You wake in a forest. Danger lurks in the shadows.",
    },
    tavern: {
      dwarf: "You wake as a dwarf in an empty tavern. Thieves break in.",
      halfling: "You wake as a halfling. The barkeep demands payment.",
      "half-orc": "You wake as a half-orc. Patrons start a fight.",
      default: "You wake in a tavern. Trouble walks through the door.",
    },
    desert: {
      lizardfolk: "You wake as lizardfolk in burning sand. Bandits approach.",
      dragonborn: "You wake as dragonborn. Sand worms emerge nearby.",
      tiefling: "You wake as a tiefling. Cultists circle you.",
      default: "You wake in endless desert. Enemies close in.",
    },
    ship: {
      merfolk: "You wake as merfolk on deck. Pirates attack!",
      triton: "You wake as a triton. The ship is sinking!",
      elf: "You wake as an elf aboard ship. Mutiny erupts!",
      default: "You wake on a ship. Storm hits!",
    },
    mountain: {
      dwarf: "You wake as a dwarf on a mountain. Avalanche starts!",
      goliath: "You wake as a goliath. Ice giants approach!",
      yeti: "You wake as a yeti. Hunters track you!",
      default: "You wake on a mountain peak. Danger descends!",
    },
    swamp: {
      lizardfolk: "You wake as lizardfolk in a swamp. Bog monsters rise!",
      goblin: "You wake as a goblin. Witch hunters arrive!",
      bullywug: "You wake as a bullywug. Poachers attack!",
      default: "You wake in murky swampland. Creatures stalk you!",
    },
    ruins: {
      elf: "You wake as an elf in ancient ruins. Guardians activate!",
      warforged: "You wake as warforged. Security systems engage!",
      changeling: "You wake as a changeling. Cultists perform rituals!",
      default: "You wake in crumbling ruins. Ancient traps trigger!",
    },
    dungeon: {
      goblin: "You wake as a goblin in prison. Guards approach!",
      tiefling: "You wake as a tiefling in chains. Inquisitors arrive!",
      "half-orc": "You wake as a half-orc prisoner. Riot breaks out!",
      default: "You wake in a dark dungeon. Danger lurks!",
    },
    battlefield: {
      orc: "You wake as an orc on a battlefield. Enemy cavalry charges!",
      dwarf: "You wake as a dwarf among corpses. Necromancers cast spells!",
      dragonborn: "You wake as dragonborn. Dragon hunters attack!",
      default: "You wake on a bloody battlefield. Battle resumes!",
    },
    library: {
      gnome: "You wake as a gnome in a library. Book mimics attack!",
      elf: "You wake as an elf among books. Librarian demons emerge!",
      tiefling: "You wake as a tiefling. Forbidden tomes come alive!",
      default: "You wake in an ancient library. Magic books turn hostile!",
    },
  };

  const locationScenarios = scenarios[location] || scenarios.cave;
  return (
    locationScenarios[race] ||
    locationScenarios.default ||
    "The Menders have revived you with divine powers."
  );
};

// Enhanced background story generation for character combinations
const getBackgroundStory = (gender: string, race: string, location: string): string => {
  const stories: Record<string, Record<string, Record<string, string>>> = {
    male: {
      orc: {
        cave: "Fragments return as you flex your muscles. You were a pit fighter once, in the underground arenas. Each victory etched strength into your bones, each defeat taught you endurance.\n\nNow, testing your grip on this stone wall, you can feel the power in your limbs. This awareness of your own capabilities feels as natural as breathing.",
        forest: "The woods whisper of raids long past. You led war parties through these very trees, judging enemy numbers by sound, measuring distance by instinct.\n\nThe orcish tactical mind automatically assesses threats. The mental arithmetic of warfare flows naturally through consciousness.",
        battlefield: "Blood calls to blood. This ground has seen you before, commanding lesser orcs through sheer presence. You remember counting heartbeats between enemy charges, measuring stamina against theirs.\n\nLeadership demanded understanding limits - strength in combat, endurance under pressure, the ability to inspire others to follow into battle."
      },
      goblin: {
        cave: "Tiny fingers trace familiar stone patterns. You lived in warrens like this, always counting - coins stolen, guards avoided, traps set.\n\nSurvival meant understanding numbers. How many seconds to pick this lock? What are the odds of that guard looking this way? The goblin brain catalogued everything as statistics, constantly calculating risk versus reward.",
        forest: "Merchant routes crossed these paths. You remember hiding in bushes, calculating - fifteen coppers in that purse, two guards, twenty percent chance they'd notice you.\n\nThe cunning mind always worked in probabilities, knowing which risks paid off and when quick reflexes meant the difference between success and capture.",
        tavern: "Cards and dice scattered these floors nightly. You counted them all - marked cards, loaded dice, drunk marks.\n\nEvery con required understanding capabilities. How charming could you be? How quick were hands? How lucky did you feel? Goblin survival demanded self-knowledge that ran deeper than most realized."
      },
      elf: {
        forest: "Centuries of meditation taught observation of essence. In the quiet moments between heartbeats, you learned to sense the flow of life force.\n\nElven longevity requires self-awareness - knowing when strength wanes, when mind sharpens, when others find you compelling. This inner sight has been cultivated across lifetimes.",
        library: "Ancient texts spoke of quantified existence - the old ways of measuring potential. You spent decades studying these principles, learning how the first elves catalogued their abilities.\n\nKnowledge was power, and power could be measured. Intellect reflects years of study, grace the accumulation of centuries.",
        ruins: "These stones remember when the people built empires through understanding. Elven civilization rose because ancestors could measure worth, allocate resources, optimize potential.\n\nYou were trained in the old ways - assessing self as one would assess fine art. Each capability represents centuries of conscious self-cultivation."
      },
      human: {
        tavern: "You commanded soldiers once, evaluating recruits with a practiced eye. This one has potential for heavy armor, that one's quick with a blade.\n\nHuman leadership meant knowing people, including self. Assessment of limits through countless battles, negotiations, challenges became second nature.",
        battlefield: "War taught knowing capabilities exactly. How far could you march? How heavy a weapon could you wield? How long could you lead?\n\nHuman commanders survived by understanding these fundamental truths about themselves and others.",
        forest: "Exploration required constant self-assessment. Can I climb that cliff? Do I have the endurance for this journey? Will the locals trust me?\n\nHuman adaptability meant knowing limits and learning when to push past them."
      }
    },
    female: {
      orc: {
        cave: "The fighting pits remember victories. As a female orc, you had to prove twice as hard, measure strength against both enemies and expectations.\n\nEvery opponent defeated taught more about capabilities - power against theirs, endurance outlasting theirs. This awareness runs deep in the warrior's heart.",
        battlefield: "War-mothers like you counted every resource - warriors under command, weapons in arsenal, capacity to inspire fear and loyalty.\n\nLeading orcish forces meant understanding everyone's capabilities, especially one's own. Strength and endurance kept alive; presence kept others following.",
        swamp: "Tribal shamans taught reading the strength in others' spirits. You learned to sense the fight in captured enemies, the loyalty in followers, the power sleeping in blood.\n\nOrcish females were expected to be both warrior and judge, understanding the depths of character."
      },
      goblin: {
        forest: "The merchant caravans knew the reputation. A female goblin who could calculate profit margins faster than most could count coins.\n\nYou learned early that intelligence was survival - knowing which marks were worth the risk, which escapes would work. This mental mathematics has always been the edge.",
        tavern: "Behind every successful goblin gang was a female calculating the odds. You were the brain that counted everything - enemy strength, guard rotations, profit potential, risk assessment.\n\nQuick mind and quicker reflexes kept the males alive through careful planning.",
        cave: "The warren was a complex operation requiring constant optimization. Who works which tunnel? How much food for winter? Which alliances benefit us?\n\nFemale goblins were the strategists, measuring every variable with precision and foresight."
      },
      elf: {
        forest: "Meditation practice taught observing essence like a perfectly still pond reflecting starlight. Female elves were expected to embody grace itself - measuring presence, cultivating charm.\n\nYou learned how voice could sway councils. This represents decades of conscious self-development.",
        library: "Ancient elven texts spoke of the quantified soul - how the first queens measured their nobles' potential. You studied these principles extensively - charm as social influence, intellect as accumulated wisdom.\n\nGrace as refined movement. These concepts have become deeply internalized.",
        ruins: "Ancestors built this civilization by understanding potential. Female elves were the architects of culture - measuring social dynamics, optimizing diplomatic relations, cultivating the arts.\n\nYou learned to assess capabilities as one would evaluate fine sculpture."
      },
      human: {
        tavern: "As tavern mistress, reading people became instant. What's their spending power? How drunk? How dangerous?\n\nFemale humans survived by understanding social dynamics - charm against their intentions, intelligence against their schemes.",
        battlefield: "Field medics learned to assess everyone quickly - how much life force remains? Can they continue fighting? Will others follow them?\n\nSaving human lives meant understanding the capabilities of everyone you treated, including self.",
        forest: "Leading exploration parties required understanding everyone's limits, including one's own. Female human leaders succeeded by optimizing group dynamics.\n\nKnowing who could handle what, pushing people just far enough without breaking them."
      }
    }
  };

  const genderStories = stories[gender] || stories.male;
  const raceStories = genderStories[race];
  if (!raceStories) {
    return `Your unique nature defies simple categorization. You've always known your capabilities intuitively - strength of body, quickness of mind, force of personality. This awareness simply makes visible what you've always felt within yourself. You measure your potential not by others' standards, but by your own internal compass.`;
  }
  
  return raceStories[location] || raceStories.cave || raceStories[Object.keys(raceStories)[0]];
};

export const getDivineInnerMonologue = (_gender: string, race: string, location: string = "cave", choice?: string) => {
  // Initialize all stats to 0 to prevent NaN
  const stats = {
    int: 0,
    agi: 0,
    str: 0,
    luck: 0,
    charm: 0,
    vit: 0,
  } as typeof player.stats;
  const gender = _gender.includes("female") ? "female" : "male";
  
  // Get starter items based on race, location, and choice
  const starterItems = getStarterItems(race, location, choice);
  
  // Apply race and gender-specific stat bonuses
  const applyStatBonuses = () => {
    if (gender === "male") {
      switch (race) {
        case "orc":
          stats.str = 2; // Battle Bonus
          break;
        case "goblin":
          stats.int = 2; // Cunning Bonus
          break;
        case "elf":
          stats.charm = 2; // Grace Bonus
          break;
        case "human":
          // All stats +1 for versatility
          stats.str = 1;
          stats.int = 1;
          stats.vit = 1;
          stats.agi = 1;
          stats.charm = 1;
          stats.luck = 1;
          break;
        case "dwarf":
          stats.vit = 3; // Endurance Bonus
          break;
        case "halfling":
          stats.luck = 3; // Fortune Bonus
          break;
        case "gnome":
          stats.int = 2; // Genius Bonus
          break;
        case "tiefling":
          stats.charm = 2; // Presence Bonus
          break;
        case "dragonborn":
          stats.str = 2; // Might Bonus
          break;
      }
    } else if (gender === "female") {
      switch (race) {
        case "orc":
          stats.str = 2; // Power Bonus
          stats.vit = 1; // Resilience Bonus
          break;
        case "goblin":
          stats.int = 2; // Brilliance Bonus
          stats.agi = 1; // Quickness Bonus
          break;
        case "elf":
          stats.charm = 3; // Radiance Bonus
          break;
        case "human":
          stats.charm = 2; // Leadership Bonus
          // All stats +1 for harmony
          stats.str = 1;
          stats.int = 1;
          stats.vit = 1;
          stats.agi = 1;
          stats.luck = 1;
          break;
        case "dwarf":
          stats.vit = 3; // Fortitude Bonus
          stats.luck = 1; // Protection Bonus
          break;
        case "halfling":
          stats.luck = 3; // Abundance Bonus
          stats.charm = 1; // Joy Bonus
          break;
        case "gnome":
          stats.int = 2; // Crafting Bonus
          break;
        case "tiefling":
          stats.charm = 3; // Allure Bonus
          break;
        case "dragonborn":
          stats.charm = 2; // Authority Bonus
          stats.str = 1; // Noble Bearing
          break;
      }
    } else {
      // Other gender - Transcendent blessing
      stats.str = 2;
      stats.int = 2;
      stats.vit = 2;
      stats.agi = 2;
      stats.charm = 2;
      stats.luck = 2;
    }
  };
  
  applyStatBonuses();
  // Generate enhanced inner monologue with background story
  const backgroundStory = getBackgroundStory(gender, race, location);
  
  const monologues: Record<string, Record<string, Record<string, string>>> = {
    male: {
      orc: {
        default: `${backgroundStory}\n\nThis deeper awareness validates what I've always known. The Eternal Warrior watches - I can sense it in my blood.\n\nNo memories of before, but my body knows combat. The gods gave me a second chance to prove my worth.`,
      },
      goblin: {
        default: `${backgroundStory}\n\nNow this awareness is crystal clear. Perfect. The Menders gave me new insights to learn and exploit.\n\nI don't remember dying, but I understand opportunity when I see it. Time to get clever with these enhanced perceptions.`,
      },
      elf: {
        default: `${backgroundStory}\n\nThe Makers' design speaks to my elven soul. What once required years of meditation is now immediately clear.\n\nI may not recall my recent past, but eternity stretches ahead. Time to cultivate this awareness like I once cultivated wisdom.`
      },
      human: {
        default: `${backgroundStory}\n\nHuman adaptability kicks in. If this is how the world works now, I'll master it. The Three Truths gave me tools - I'll use them wisely.\n\nWhatever I was before, I'm starting fresh now. Time to see what I can become.`,
      },
      dwarf: {
        default: `${backgroundStory}\n\nBy stone and steel, this deeper understanding makes sense now. The Makers speak in the language I understand - practical measurement.\n\nDeath didn't stop me. This awareness won't define me. But it will help me forge something better.`,
      },
      halfling: {
        default: `${backgroundStory}\n\nLucky insights dawn on me! My halfling intuition says this is good fortune. The Word Weaver's blessing manifests for a reason.\n\nAdventure calls, and I answer. Time to prove small folk have big destinies.`,
      },
      gnome: {
        default: `${backgroundStory}\n\nFascinating! A systematized understanding of existence! My gnomish mind immediately starts calculating optimization paths. This is the Makers' technology beyond my wildest inventions.\n\nTheir design is logical. I can work with logic. Time to experiment.`
      },
      tiefling: {
        default: `${backgroundStory}\n\nInfernal heritage meets divine blessing. The Three Truths don't judge my bloodline. This awareness reflects my true potential, not my origins.\n\nHell prepared me for this. Time to transcend expectations.`,
      },
      dragonborn: {
        default: `${backgroundStory}\n\nDraconic pride burns despite the Breakers' curse. This understanding quantifies my ancestral might. Every capability is a treasure to be increased.\n\nMy roar will shake the heavens. The curse became a blessing.`,
      },
      default: {
        default: `${backgroundStory}\n\nThe divine powers... they see everything I am. This deeper awareness isn't just data - it's potential. Every capability can grow. Every limit can be broken.\n\nI died. But the Menders brought me back stronger. Let the real adventure begin.`,
      },
    },
    female: {
      orc: {
        default: `${backgroundStory}\n\nPower flows through me like molten steel. The Eternal Warrior recognizes my warrior's heart. This awareness validates what I've always known.\n\nI am strength incarnate. The battlefield awaits my return.`,
      },
      goblin: {
        default: `${backgroundStory}\n\nClever little insight... just like me. My sharp mind immediately grasps the implications. Understanding means growth. Growth means opportunity.\n\nThe Menders chose wisely. Time to show them goblin ingenuity.`,
      },
      elf: {
        default: `${backgroundStory}\n\nEthereal beauty meets divine precision. My elven grace now has deeper meaning. Ancient wisdom becomes focused understanding.\n\nThe forest taught me patience. The Makers will teach me transcendence.`,
      },
      human: {
        default: `${backgroundStory}\n\nThis awareness feels like stories come to life. My human heart races with possibility. If I can understand my capabilities so clearly, I can shape my own destiny.\n\nThe Three Truths believe in me. I won't disappoint them.`,
      },
      dwarf: {
        default: `${backgroundStory}\n\nStone and steel, now with deeper understanding. My dwarven soul resonates with the Makers' structure. Order. Logic. Growth.\n\nThe mountain endures. So do I. Time to forge a legend.`,
      },
      halfling: {
        default: `${backgroundStory}\n\nThis insight sparkles like treasure. My halfling heart feels the Word Weaver's kindness. They gave me more than life - they gave me potential.\n\nLuck favors the bold. Time to write my story.`,
      },
      gnome: {
        default: `${backgroundStory}\n\nMarvelous! A systematic approach to existence! My inventive mind sees infinite possibilities. The Makers' design is the greatest creation I've ever encountered.\n\nTime to innovate. Let's see what we can build together.`,
      },
      tiefling: {
        default: `${backgroundStory}\n\nBeautiful understanding, free from judgment. The divine powers see my worth, not my heritage. This awareness is my truth.\n\nI'll prove them right. Time to rise above expectations.`,
      },
      dragonborn: {
        default: `${backgroundStory}\n\nDraconic majesty, now understood. This awareness sings of ancient power. Despite the Breakers' curse, my bloodline's strength is recognized.\n\nI am magnificent. Time to claim my destiny.`,
      },
      default: {
        default: `${backgroundStory}\n\nI see myself... truly see myself. This awareness reflects my essence. Every capability is a promise of what I can become.\n\nThe Menders gave me more than life. They gave me infinite possibility.`,
      },
    },
    other: {
      default: {
        default: `${backgroundStory}\n\nThe divine powers see beyond traditional boundaries. This awareness doesn't define me - it liberates me. Every insight is potential waiting to be unleashed.\n\nI am more than the sum of my parts. Time to prove it.`
      },
    },
  };

  const genderMonologues = monologues[gender] || monologues.other;
  const raceMonologues = genderMonologues[race] || genderMonologues.default;

  const baseMonologue = raceMonologues.default;

  const divineBlessings: Record<string, Record<string, string>> = {
    male: {
      orc: `\n\nSomething stirs. A presence, distant yet familiar.\n\nVitality surges through you unexpectedly. Your strength feels... more. Not doubled, but enhanced. You don't know why, but you feel ready for battle.`,
      goblin: `\n\nA tickle at the edge of your thoughts. Something amused by your survival.\n\nHealth returns, and your already quick mind feels sharper. You see angles, opportunities. Whatever touched you appreciates cleverness.`,
      elf: `\n\nAn ancient rhythm pulses through you, like a half-remembered song.\n\nLife and magic flow in equal measure. Your grace feels enhanced, more present. There's a connection to something vast, but you can't name it.`,
      human: `\n\nMultiple presences brush against your consciousness, then fade.\n\nLife force restored. You feel balanced - slightly better in every way. Your adaptable nature has been... recognized? Enhanced? You're not sure.`,
      dwarf: `\n\nWarmth spreads through your bones, like forge-fire but... different.\n\nYour body feels whole, solid. Your natural endurance seems reinforced. Stone and steel resonate with something deep inside you.`,
      halfling: `\n\nSomething chuckles softly, like coins jingling in a cosmic pocket.\n\nHealth returns, and you feel luckier than before. Fortune seems to favor you more than usual. The universe might be cheating on your behalf.`,
      gnome: `\n\nThe Makers buzz with inventive excitement. Your wounds heal completely, your mind sharpens remarkably, and magical energy flows more efficiently through your inventive consciousness.\n\nGnomish brilliance amplifies. Your inventive mind syncs perfectly with the Makers' logic.`,
      tiefling: `\n\nThe Sundered God blazes with infernal recognition. Your vitality returns fully, your presence becomes more compelling, and shadows respond more readily to your will.\n\nInfernal blood ignites with divine power. Your otherworldly nature becomes your strength.`,
      dragonborn: `\n\nSomething ancient acknowledges you. Pride? Regret? Both?\n\nVitality returns. Your strength increases, and heat stirs in your throat. Your blood burns with power you can't fully understand.`,
      default: `\n\nA gentle presence touches you briefly, then withdraws.\n\nLife and energy return. You feel whole, prepared. Something wants you to succeed, though you don't know what or why.`
    },
    female: {
      orc: `\n\nA fierce presence acknowledges your warrior's heart.\n\nVitality surges back. Both strength and endurance grow slightly. Something approves of your fighting spirit, though you can't say what.`,
      goblin: `\n\nSomething sparkles at the edge of perception, delighted.\n\nHealth returns. Your wit sharpens, and you feel quicker. Problems seem simpler. A presence appreciates your cunning.`,
      elf: `\n\nAn ethereal song touches your soul, beautiful and sad.\n\nLife and magic restored. Your natural grace amplifies noticeably. You feel luminous, connected to something ancient and mourning.`,
      human: `\n\nMultiple presences touch you with compassion.\n\nYou feel whole, balanced. Your natural charisma and empathy strengthen. Every aspect of you improves slightly. Something values your ability to unite.`,
      dwarf: `\n\nA presence solid as mountain stone surrounds you.\n\nYour endurance deepens, becomes foundational. You feel protected, protective. Whatever blessed you values steadfastness.`,
      halfling: `\n\nWarmth and laughter echo from somewhere distant.\n\nYour natural luck amplifies significantly. Joy bubbles up from within. The universe seems inclined to help you, for reasons unknown.`,
      gnome: `\n\nA creative force hums with interest in your potential.\n\nYour intellect sharpens for creation. Magic flows more readily through your inventive mind. Something wants to see what you'll build.`,
      tiefling: `\n\nA fractured presence finds beauty in your darkness.\n\nYour presence becomes more compelling, almost magnetic. Shadows respond to you more readily. Your heritage is seen as strength, not curse.`,
      dragonborn: `\n\nAncient power recognizes ancient blood.\n\nYour presence gains authority, your bearing becomes noble. Despite walking as mortals, something remembers what dragons once were.`,
      default: `\n\nA nurturing presence wraps around you momentarily.\n\nGentle strength flows through your being. You feel protected, empowered. Whatever touched you cares about your survival.`,
    },
    other: {
      default: `\n\nSomething beyond binary understanding acknowledges you.\n\nYour unique essence harmonizes with... something. Every aspect of your being feels recognized, accepted, enhanced.`,
    },
  };

  const genderBlessings = divineBlessings[gender] || divineBlessings.other;
  const divineBlessing = genderBlessings[race] || genderBlessings.default;
  
  // Add item discovery text
  const itemText = `\n\n[ITEMS RECEIVED]\n${starterItems.map(item => 
    `+ ${item.name} (${item.quantity}x)`
  ).join('\n')}`;

  return { 
    text: baseMonologue + divineBlessing + itemText, 
    stats,
    items: starterItems 
  };
};