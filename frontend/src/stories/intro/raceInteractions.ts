import type {
  ChoiceConfig,
  StoryNode,
} from "../../components/story/StoryNavigator";
import { player } from "../../store/player";

// Simple ending node for race interactions
const createEndingNode = (text: string): StoryNode => ({
  id: "interaction-end",
  text: text,
  // No next - story ends here
});

export const getRaceInteraction = (race: string): StoryNode => {
  const interactions: Record<string, StoryNode> = {
    orc: {
      id: "orc-interaction",
      text: `As you regain consciousness, you notice you're in a section of the area marked by old battle scars. The ground is torn from ancient conflicts, and the air still carries echoes of war.

Orcish blood stirs in recognition of this place of battle.

Distant war drums echo from deeper within... [approach]`,
      choices: {
        approach: (): ChoiceConfig => ({
          variant: "text",
          list: ["Move toward the war drums", "Explore the quieter section"],
        }),
      },
      next: (choices) => {
        if (choices.approach === "Move toward the war drums") {
          player.stats.str = (player.stats.str || 0) + 2;
          player.bar.hp = (player.bar.hp || 0) + 5;
          return createEndingNode(
            "Moving to the heart of the battleground. The violent energies strengthen a warrior's spirit."
          );
        } else {
          player.stats.agi = (player.stats.agi || 0) + 1;
          return createEndingNode(
            "Finding a more peaceful section. The contrast teaches the value of choosing battles wisely."
          );
        }
      },
    },
    goblin: {
      id: "goblin-interaction",
      text: `Keen goblin eyes detect glittering surfaces and reflective debris everywhere. The area sparkles with hidden treasures and mysterious energies.

Goblin instincts sense secrets worth discovering.

Something moves in the shadowy corners... [react]`,
      choices: {
        react: (): ChoiceConfig => ({
          variant: "text",
          list: ["Sneak toward the shadows", "Search the glittering area"],
        }),
      },
      next: (choices) => {
        if (choices.react === "Sneak toward the shadows") {
          player.stats.agi = (player.stats.agi || 0) + 2;
          player.stats.luck = (player.stats.luck || 0) + 1;
          return createEndingNode(
            "Moving through darkness with practiced stealth. The shadows offer welcome."
          );
        } else {
          player.stats.int = (player.stats.int || 0) + 2;
          player.bar.mp = (player.bar.mp || 0) + 10;
          return createEndingNode(
            "Exploring the glittering area reveals magical energy that enhances the mind."
          );
        }
      },
    },
    troll: {
      id: "troll-interaction",
      text: `Regenerating flesh knits together with each movement. This section smells of old feasts and abundance - a place where sustenance once flowed freely.

The rich scents trigger troll metabolism, building strength.

Hunger stirs, sensing different areas nearby... [decide]`,
      choices: {
        decide: (): ChoiceConfig => ({
          variant: "text",
          list: ["Move to the feast area", "Explore the barren section"],
        }),
      },
      next: (choices) => {
        if (choices.decide === "Move to the feast area") {
          player.stats.str = (player.stats.str || 0) + 3;
          player.bar.hp = (player.bar.hp || 0) + 15;
          return createEndingNode(
            "The rich energies of this place nourish your troll constitution, making you significantly stronger."
          );
        } else {
          player.stats.int = (player.stats.int || 0) + 2;
          return createEndingNode(
            "Choosing the challenging path. Hardship sharpens the mind and builds character."
          );
        }
      },
    },
    kobold: {
      id: "kobold-interaction",
      text: `Draconic heritage resonates with a section radiating faint warmth. Intricate passages and clever mechanisms fill the area - perfect for kobold size and cunning.

Kobold instincts recognize this place of traps and treasures.

Two different areas beckon for exploration... [approach]`,
      choices: {
        approach: (): ChoiceConfig => ({
          variant: "text",
          list: ["Navigate the trapped section", "Study the area carefully"],
        }),
      },
      next: (choices) => {
        if (choices.approach === "Navigate the trapped section") {
          player.stats.int = (player.stats.int || 0) + 2;
          player.stats.luck = (player.stats.luck || 0) + 2;
          player.stats.agi = (player.stats.agi || 0) + 1;
          return createEndingNode(
            "Skillfully navigating the dangerous area. Kobold cunning serves well."
          );
        } else {
          player.stats.int = (player.stats.int || 0) + 3;
          player.stats.luck = (player.stats.luck || 0) + 1;
          return createEndingNode(
            "Your careful observation reveals hidden patterns. Knowledge gained through patience."
          );
        }
      },
    },
    elf: {
      id: "elf-interaction",
      text: `Elven senses detect ancient magic saturating this section. The area pulses with old energies that speak to an immortal soul.

Ancestral presence lingers in this sacred place.

Two paths diverge before you... [respond]`,
      choices: {
        respond: (): ChoiceConfig => ({
          variant: "text",
          list: ["Follow the sacred path", "Explore the mystical grove"],
        }),
      },
      next: (choices) => {
        if (choices.respond === "Follow the sacred path") {
          player.stats.int = (player.stats.int || 0) + 3;
          player.bar.mp = (player.bar.mp || 0) + 15;
          player.stats.charm = (player.stats.charm || 0) + 2;
          return createEndingNode(
            "The sacred path connects you deeply to ancient elven wisdom and grace."
          );
        } else {
          player.stats.int = (player.stats.int || 0) + 2;
          player.bar.mp = (player.bar.mp || 0) + 20;
          return createEndingNode(
            "The mystical grove overflows with pure magical energy that flows into your being."
          );
        }
      },
    },
    human: {
      id: "human-interaction",
      text: `Adaptable human nature allows tactical assessment of this battlefield. A strategic command position, a field medic station, and a supply cache are visible - each representing different aspects of human warfare mastery.

The tactical situation presents several options on this blood-soaked ground... [choose]`,
      choices: {
        choose: (): ChoiceConfig => ({
          variant: "text",
          list: [
            "Take the command position",
            "Visit the field medic station",
            "Explore the supply cache",
          ],
        }),
      },
      next: (choices) => {
        if (choices.choose === "Take the command position") {
          player.stats.str = (player.stats.str || 0) + 3;
          player.bar.hp = (player.bar.hp || 0) + 10;
          return createEndingNode(
            "The command position's tactical advantage strengthens your leadership and combat readiness."
          );
        } else if (choices.choose === "Visit the field medic station") {
          player.stats.int = (player.stats.int || 0) + 3;
          player.bar.mp = (player.bar.mp || 0) + 15;
          return createEndingNode(
            "The field medic station's knowledge of battlefield healing expands your mind and magical understanding."
          );
        } else {
          player.stats.charm = (player.stats.charm || 0) + 3;
          player.stats.luck = (player.stats.luck || 0) + 2;
          return createEndingNode(
            "The supply cache teaches you the importance of logistics and battlefield fortune."
          );
        }
      },
    },
    halfling: {
      id: "halfling-interaction",
      text: `Halfling instincts recognize a cozy section that feels like home - comfort and hidden pathways abound. Multiple small alcoves and secret nooks reveal themselves, sized perfectly for halfling exploration.

This area radiates warmth and good fortune.

Movement sounds from nearby passages... [act]`,
      choices: {
        act: (): ChoiceConfig => ({
          variant: "text",
          list: ["Explore the hidden passages", "Stay in the comfortable area"],
        }),
      },
      next: (choices) => {
        if (choices.act === "Explore the hidden passages") {
          player.stats.luck = (player.stats.luck || 0) + 4;
          player.stats.agi = (player.stats.agi || 0) + 2;
          return createEndingNode(
            "The secret passages reveal themselves to you, enhancing your natural halfling stealth and luck."
          );
        } else {
          player.stats.luck = (player.stats.luck || 0) + 3;
          player.stats.charm = (player.stats.charm || 0) + 3;
          return createEndingNode(
            "The comfortable area fills you with contentment and charm, true to halfling nature."
          );
        }
      },
    },
    gnome: {
      id: "gnome-interaction",
      text: `Gnomish curiosity awakens at the sight of intricate mechanisms and clockwork wonders. The area hums with mechanical energy and innovation.

An inventive mind springs to life, stimulated by the environment.

Two different workshop areas present themselves... [respond]`,
      choices: {
        respond: (): ChoiceConfig => ({
          variant: "text",
          list: ["Enter the active workshop", "Explore the experimental lab"],
        }),
      },
      next: (choices) => {
        if (choices.respond === "Enter the active workshop") {
          player.stats.int = (player.stats.int || 0) + 4;
          player.bar.mp = (player.bar.mp || 0) + 10;
          return createEndingNode(
            "The active workshop's energy enhances your inventive capabilities and magical understanding."
          );
        } else {
          player.stats.int = (player.stats.int || 0) + 3;
          player.stats.agi = (player.stats.agi || 0) + 2;
          player.bar.mp = (player.bar.mp || 0) + 10;
          return createEndingNode(
            "The experimental lab's chaotic energy sharpens both your mind and reflexes."
          );
        }
      },
    },
    dwarf: {
      id: "dwarf-interaction",
      text: `Dwarf instincts recognize masterful stonework all around. The area resonates with the skill and dedication of ancient craftsmen.

Solid stone underfoot strengthens the dwarven spirit.

Two different areas call out... [decide]`,
      choices: {
        decide: (): ChoiceConfig => ({
          variant: "text",
          list: ["Visit the warrior's hall", "Enter the craftsman's workshop"],
        }),
      },
      next: (choices) => {
        if (choices.decide === "Visit the warrior's hall") {
          player.stats.str = (player.stats.str || 0) + 4;
          player.bar.hp = (player.bar.hp || 0) + 10;
          return createEndingNode(
            "The warrior's hall fills you with battle-ready strength and dwarven resilience."
          );
        } else {
          player.stats.str = (player.stats.str || 0) + 2;
          player.stats.int = (player.stats.int || 0) + 2;
          player.bar.hp = (player.bar.hp || 0) + 10;
          return createEndingNode(
            "The craftsman's workshop awakens both your strength and creative intelligence."
          );
        }
      },
    },
    "half-orc": {
      id: "halforc-interaction",
      text: `Dual heritage reveals both warrior's cache and scholar's supplies nearby. A mysterious third option also appears - a shaman's pouch.

Each calls to a different part of you... [choose]`,
      choices: {
        choose: (): ChoiceConfig => ({
          variant: "text",
          list: ["Warrior's cache", "Scholar's supplies", "Shaman's pouch"],
        }),
      },
      next: (choices) => {
        if (choices.choose === "Warrior's cache") {
          player.stats.str = (player.stats.str || 0) + 3;
          player.bar.hp = (player.bar.hp || 0) + 15;
          return createEndingNode(
            "Embracing orcish strength. The weapons feel like natural extensions."
          );
        } else if (choices.choose === "Scholar's supplies") {
          player.stats.int = (player.stats.int || 0) + 3;
          player.stats.charm = (player.stats.charm || 0) + 2;
          return createEndingNode(
            "Choosing wisdom over strength. The human side seeks knowledge."
          );
        } else {
          player.stats.str = (player.stats.str || 0) + 1;
          player.stats.int = (player.stats.int || 0) + 2;
          player.bar.mp = (player.bar.mp || 0) + 10;
          return createEndingNode(
            "The shaman's path balances both halves of a dual nature. Balance brings wholeness."
          );
        }
      },
    },
    lizardfolk: {
      id: "lizardfolk-interaction",
      text: `Cold blood warms, sensing prey nearby. Medicinal herbs also grow in the moisture. Primal instincts war with newfound intelligence.

Hunt or gather... [choose]`,
      choices: {
        choose: (): ChoiceConfig => ({
          variant: "text",
          list: ["Hunt the prey", "Gather herbs"],
        }),
      },
      next: (choices) => {
        if (choices.choose === "Hunt the prey") {
          player.stats.str = (player.stats.str || 0) + 2;
          player.stats.agi = (player.stats.agi || 0) + 2;
          player.bar.hp = (player.bar.hp || 0) + 10;
          return createEndingNode(
            "The hunt is successful. Fresh meat strengthens your body and sharpens your instincts."
          );
        } else {
          player.stats.int = (player.stats.int || 0) + 3;
          player.bar.hp = (player.bar.hp || 0) + 5;
          player.bar.mp = (player.bar.mp || 0) + 10;
          return createEndingNode(
            "The herbs provide both healing and clarity. Your choice of wisdom over instinct is rewarded."
          );
        }
      },
    },
    dragonborn: {
      id: "dragonborn-interaction",
      text: `Draconic blood resonates powerfully in this section - a place that once housed great treasures and elemental power. The very air tingles with draconic energy.

Ancient heritage awakens in response to this place of power.

Two paths of power beckon to you... [claim]`,
      choices: {
        claim: (): ChoiceConfig => ({
          variant: "text",
          list: ["Enter the treasury chamber", "Explore the meditation hall"],
        }),
      },
      next: (choices) => {
        if (choices.claim === "Enter the treasury chamber") {
          player.stats.str = (player.stats.str || 0) + 2;
          player.stats.charm = (player.stats.charm || 0) + 3;
          player.bar.mp = (player.bar.mp || 0) + 10;
          return createEndingNode(
            "The treasury chamber's draconic pride and power flow into your being."
          );
        } else {
          player.stats.int = (player.stats.int || 0) + 3;
          player.stats.luck = (player.stats.luck || 0) + 2;
          return createEndingNode(
            "The meditation hall teaches you the wisdom of ancient dragons and thoughtful power."
          );
        }
      },
    },
    tiefling: {
      id: "tiefling-interaction",
      text: `Infernal heritage detects a summoning circle nearby, partially active. Dark energy swirls within, offering power... at a price.

Harness it or destroy it... [decide]`,
      choices: {
        decide: (): ChoiceConfig => ({
          variant: "text",
          list: ["Harness the power", "Break the circle"],
        }),
      },
      next: (choices) => {
        if (choices.decide === "Harness the power") {
          player.stats.int = (player.stats.int || 0) + 2;
          player.stats.charm = (player.stats.charm || 0) + 2;
          player.bar.mp = (player.bar.mp || 0) + 20;
          return createEndingNode(
            "The dark energy flows into you. Your infernal nature allows you to control it... mostly."
          );
        } else {
          player.stats.int = (player.stats.int || 0) + 3;
          player.stats.luck = (player.stats.luck || 0) + 3;
          return createEndingNode(
            "Breaking the circle releases grateful spirits. Sometimes denying power grants greater strength."
          );
        }
      },
    },
    merfolk: {
      id: "merfolk-interaction",
      text: `This section contains pools of crystal-clear water. The aquatic environment resonates with merfolk nature, feeling like home.

The water's energy flows through, awakening sea heritage.

Different currents lead to separate areas... [respond]`,
      choices: {
        respond: (): ChoiceConfig => ({
          variant: "text",
          list: ["Follow the deep current", "Stay with the gentle flow"],
        }),
      },
      next: (choices) => {
        if (choices.respond === "Follow the deep current") {
          player.stats.agi = (player.stats.agi || 0) + 3;
          player.stats.int = (player.stats.int || 0) + 2;
          player.bar.mp = (player.bar.mp || 0) + 10;
          return createEndingNode(
            "The deep current area enhances your swimming grace and oceanic wisdom."
          );
        } else {
          player.stats.charm = (player.stats.charm || 0) + 3;
          player.stats.int = (player.stats.int || 0) + 2;
          player.bar.mp = (player.bar.mp || 0) + 10;
          return createEndingNode(
            "The gentle flow area fills you with the sea's tranquil beauty and charm."
          );
        }
      },
    },
    triton: {
      id: "triton-interaction",
      text: `Noble triton blood recognizes a conch shell of authority. Blowing it might summon aid... or attention.

The shell vibrates with power: +2 STR, +2 CHARM

Will you sound it... [decide]`,
      choices: {
        decide: (): ChoiceConfig => ({
          variant: "text",
          list: ["Sound the horn", "Keep it silent"],
        }),
      },
      next: (choices) => {
        if (choices.decide === "Sound the horn") {
          player.stats.str = (player.stats.str || 0) + 2;
          player.stats.charm = (player.stats.charm || 0) + 3;
          player.bar.hp = (player.bar.hp || 0) + 10;
          return createEndingNode(
            "The call echoes with authority. You've announced your return to the world."
          );
        } else {
          player.stats.str = (player.stats.str || 0) + 2;
          player.stats.agi = (player.stats.agi || 0) + 2;
          player.stats.charm = (player.stats.charm || 0) + 2;
          return createEndingNode(
            "Discretion proves wise. The shell's power flows into you quietly."
          );
        }
      },
    },
    goliath: {
      id: "goliath-interaction",
      text: `A massive goliath frame easily moves a boulder others couldn't budge. Beneath lies a cache of climbing gear and a strength-testing stone.

Lifting the stone properly grants: +4 STR, +15 HP

Test your might... [attempt]`,
      choices: {
        attempt: (): ChoiceConfig => ({
          variant: "text",
          list: ["Full power lift", "Controlled technique"],
        }),
      },
      next: (choices) => {
        if (choices.attempt === "Full power lift") {
          player.stats.str = (player.stats.str || 0) + 5;
          player.bar.hp = (player.bar.hp || 0) + 15;
          return createEndingNode(
            "Lifting with raw power! The stone cracks under goliath grip, proving true strength."
          );
        } else {
          player.stats.str = (player.stats.str || 0) + 3;
          player.stats.int = (player.stats.int || 0) + 2;
          player.bar.hp = (player.bar.hp || 0) + 15;
          return createEndingNode(
            "Perfect form. Strength with control - the mark of a true goliath warrior."
          );
        }
      },
    },
    yeti: {
      id: "yeti-interaction",
      text: `Thick fur provides warmth while frozen prey lies preserved in ice. Yeti instincts detect an approaching blizzard.

The cold is home... [act]`,
      choices: {
        act: (): ChoiceConfig => ({
          variant: "text",
          list: ["Feast on the prey", "Embrace the blizzard"],
        }),
      },
      next: (choices) => {
        if (choices.act === "Feast on the prey") {
          player.stats.str = (player.stats.str || 0) + 3;
          player.bar.hp = (player.bar.hp || 0) + 20;
          return createEndingNode(
            "The frozen meat strengthens you. Your body is ready for any challenge."
          );
        } else {
          player.stats.str = (player.stats.str || 0) + 2;
          player.stats.agi = (player.stats.agi || 0) + 2;
          player.bar.mp = (player.bar.mp || 0) + 10;
          return createEndingNode(
            "The blizzard's fury transforms into power. Becoming one with the storm."
          );
        }
      },
    },
    bullywug: {
      id: "bullywug-interaction",
      text: `Amphibian senses detect moisture everywhere. Glowing eggs float in a puddle - possibly magical, definitely edible.

A tongue flicks out instinctively... [decide]`,
      choices: {
        decide: (): ChoiceConfig => ({
          variant: "text",
          list: ["Eat the eggs", "Save them"],
        }),
      },
      next: (choices) => {
        if (choices.decide === "Eat the eggs") {
          player.stats.agi = (player.stats.agi || 0) + 3;
          player.bar.hp = (player.bar.hp || 0) + 10;
          player.bar.mp = (player.bar.mp || 0) + 5;
          return createEndingNode(
            "The eggs grant surprising agility. More frog than ever before!"
          );
        } else {
          player.stats.int = (player.stats.int || 0) + 3;
          player.stats.luck = (player.stats.luck || 0) + 2;
          return createEndingNode(
            "Saving the eggs for later. Planning ahead - evolution in action!"
          );
        }
      },
    },
    "witch-kin": {
      id: "witchkin-interaction",
      text: `Witch blood recognizes a familiar's collar and a cauldron with residual potion. The magic here is old and willing.

Both call to you... [choose]`,
      choices: {
        choose: (): ChoiceConfig => ({
          variant: "text",
          list: ["Summon familiar", "Brew potion"],
        }),
      },
      next: (choices) => {
        if (choices.choose === "Summon familiar") {
          player.stats.int = (player.stats.int || 0) + 2;
          player.stats.charm = (player.stats.charm || 0) + 3;
          player.bar.mp = (player.bar.mp || 0) + 15;
          return createEndingNode(
            "A shadow cat answers your call. Your familiar bond is established."
          );
        } else {
          player.stats.int = (player.stats.int || 0) + 4;
          player.bar.mp = (player.bar.mp || 0) + 20;
          return createEndingNode(
            "The potion bubbles perfectly. Your witch heritage guides your hands."
          );
        }
      },
    },
    "swamp-kin": {
      id: "swampkin-interaction",
      text: `The swamp whispers secrets to you. Mushrooms that grant visions grow nearby, while wisps offer to guide you deeper.

The swamp tests you... [choose]`,
      choices: {
        choose: (): ChoiceConfig => ({
          variant: "text",
          list: ["Eat mushrooms", "Follow wisps"],
        }),
      },
      next: (choices) => {
        if (choices.choose === "Eat mushrooms") {
          player.stats.int = (player.stats.int || 0) + 3;
          player.stats.luck = (player.stats.luck || 0) + 2;
          player.bar.mp = (player.bar.mp || 0) + 10;
          return createEndingNode(
            "Visions of possible futures flood your mind. The swamp has shared its wisdom."
          );
        } else {
          player.stats.agi = (player.stats.agi || 0) + 3;
          player.stats.charm = (player.stats.charm || 0) + 2;
          return createEndingNode(
            "The wisps lead you to a grove of power. You've earned the swamp's trust."
          );
        }
      },
    },
    warforged: {
      id: "warforged-interaction",
      text: `Construct sensors detect compatible upgrade modules nearby. A power core and a memory bank both ping with availability.

System upgrade available... [select]`,
      choices: {
        select: (): ChoiceConfig => ({
          variant: "text",
          list: ["Install power core", "Install memory bank"],
        }),
      },
      next: (choices) => {
        if (choices.select === "Install power core") {
          player.stats.str = (player.stats.str || 0) + 3;
          player.bar.hp = (player.bar.hp || 0) + 15;
          player.bar.mp = (player.bar.mp || 0) + 5;
          return createEndingNode(
            "Power core online. Your combat systems operate at peak efficiency."
          );
        } else {
          player.stats.int = (player.stats.int || 0) + 4;
          player.bar.mp = (player.bar.mp || 0) + 15;
          return createEndingNode(
            "Memory bank integrated. Previous combat data and magical protocols restored."
          );
        }
      },
    },
    changeling: {
      id: "changeling-interaction",
      text: `Shapeshifting nature reveals this area differently than others would see it. Multiple paths and possibilities appear - sections resonating with different aspects of identity.

Fluid changeling nature adapts to the environment's potential.

Three distinct areas call to different sides of you... [choose]`,
      choices: {
        choose: (): ChoiceConfig => ({
          variant: "text",
          list: [
            "Enter the warrior's domain",
            "Visit the diplomat's court",
            "Explore the trickster's maze",
          ],
        }),
      },
      next: (choices) => {
        if (choices.choose === "Enter the warrior's domain") {
          player.stats.str = (player.stats.str || 0) + 3;
          player.stats.agi = (player.stats.agi || 0) + 2;
          return createEndingNode(
            "The warrior's domain shapes your form toward strength and combat readiness."
          );
        } else if (choices.choose === "Visit the diplomat's court") {
          player.stats.charm = (player.stats.charm || 0) + 4;
          player.stats.int = (player.stats.int || 0) + 2;
          return createEndingNode(
            "The diplomat's court refines your social graces and intellectual capabilities."
          );
        } else {
          player.stats.agi = (player.stats.agi || 0) + 3;
          player.stats.luck = (player.stats.luck || 0) + 3;
          return createEndingNode(
            "The trickster's maze enhances your agility and fortune through chaos and adaptation."
          );
        }
      },
    },
  };

  // Default interaction for custom races
  const defaultInteraction: StoryNode = {
    id: "default-interaction",
    text: `This section pulses with raw System energy. The area adapts to an awakened presence, recognizing a unique nature.

The environment responds, ready to be shaped.

Different energy flows swirl nearby... [channel]`,
    choices: {
      channel: (): ChoiceConfig => ({
        variant: "text",
        list: [
          "Move toward physical energy",
          "Seek mental enlightenment",
          "Find balanced harmony",
        ],
      }),
    },
    next: (choices) => {
      if (choices.channel === "Move toward physical energy") {
        player.stats.str = (player.stats.str || 0) + 3;
        player.stats.agi = (player.stats.agi || 0) + 2;
        player.bar.hp = (player.bar.hp || 0) + 10;
        return createEndingNode(
          "The physical energy area enhances your body's capabilities."
        );
      } else if (choices.channel === "Seek mental enlightenment") {
        player.stats.int = (player.stats.int || 0) + 3;
        player.stats.charm = (player.stats.charm || 0) + 2;
        player.bar.mp = (player.bar.mp || 0) + 15;
        return createEndingNode(
          "The enlightenment area expands your mind and magical potential."
        );
      } else {
        player.stats.str = (player.stats.str || 0) + 2;
        player.stats.int = (player.stats.int || 0) + 2;
        player.stats.agi = (player.stats.agi || 0) + 1;
        player.stats.luck = (player.stats.luck || 0) + 1;
        player.stats.charm = (player.stats.charm || 0) + 1;
        return createEndingNode(
          "The harmonious area enhances all aspects of your being equally."
        );
      }
    },
  };

  return interactions[race] || defaultInteraction;
};
