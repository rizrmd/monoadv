import StoryWrapper from "./components/StoryWrapper";
import { StoryNode } from "./components/StoryEntry";
import { introStory } from "./stories/intro/intro";
import { PlayerStatusBar } from "./components/PlayerStatusBar";
import { useSnapshot } from "valtio";
import { player } from "./store/player";
import { cn } from "./utils/cn";
import { useEffect, useState } from "react";
import { persistence } from "./store/persistence";
import { SaveLoadMenu } from "./components/SaveLoadMenu";
import { store as storyStore } from "./components/StoryStore";
import { storyManager } from "./store/storyManager";

const App: React.FC = () => {
  const snap = useSnapshot(player);
  const [initialStory, setInitialStory] = useState<StoryNode | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Check if we're coming from a reset
    const isResetting = sessionStorage.getItem('game_resetting') === 'true';
    if (isResetting) {
      console.log('Game reset detected, clearing flag and starting fresh');
      sessionStorage.removeItem('game_resetting');
      // Reset player state to initial values
      player.gender = "";
      player.race = "";
      player.location = "";
      player.equipment = [];
      player.introComplete = false;
      player.bar = { hp: 0, mp: 0 };
      player.stats = {
        int: 0,
        agi: 0,
        str: 0,
        luck: 0,
        charm: 0,
        vit: 0,
      };
      player.inventory = [];
      player.equippedItems = {
        weapon: null,
        armor: null,
        accessory: null,
        blessing: null,
      };
      player.npcRelationships = {};
      player.activeQuests = [];
      player.completedQuests = [];
      player.gold = 0;
      player.deityFavor = {};
      player.mythsDiscovered = [];
      player.propheciesWitnessed = [];
      // Reset story manager state
      storyManager.reset();
      // Reset story store state
      storyStore.story.choices.clear();
      storyStore.story.choiceHistory = [];
      storyStore.story.currentNodeId = null;
      // Don't load any saved data
      setInitialStory(introStory);
      setIsLoaded(true);
      return;
    }
    
    // Initialize story manager
    storyManager.initialize();
    
    // Load saved game on mount
    const hasLoaded = persistence.load();
    if (hasLoaded && storyManager.state.currentStory) {
      console.log("Game loaded from saved progress");
      setInitialStory(storyManager.state.currentStory);
    } else {
      // No save or couldn't restore - use intro
      setInitialStory(introStory);
    }
    setIsLoaded(true);

    // Set up auto-save every 30 seconds
    const clearAutoSave = persistence.setupAutoSave(30000);

    // Save on page unload/refresh
    const handleBeforeUnload = () => {
      persistence.save();
    };
    window.addEventListener("beforeunload", handleBeforeUnload);

    // Save on visibility change (tab switch, minimize)
    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        persistence.save();
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      clearAutoSave();
      window.removeEventListener("beforeunload", handleBeforeUnload);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);
  // Define the story structure with TypeScript controlling the flow
  const story: StoryNode = {
    id: "intro",
    text: "You wake up in a mysterious room. Do you want to explore the [action]?",
    choices: {
      action: ["door", "window"],
    },
    next: (choices) => {
      if (choices.action === "door") {
        return {
          id: "hallway",
          text: "You open the door and find a long hallway. Do you go [direction]?",
          choices: {
            direction: ["left", "right"],
          } as Record<string, string[]>,
          next: (choices) => {
            if (choices.direction === "left") {
              const treasureOutcomes = [
                "You find a treasure chest filled with gold! Your adventure ends in riches.",
                "You discover an ancient vault overflowing with precious gems!",
                "A hidden cache of magical artifacts awaits you!",
              ];
              return {
                id: "treasure",
                text: treasureOutcomes[
                  Math.floor(Math.random() * treasureOutcomes.length)
                ],
              };
            } else {
              const wizardOutcomes = [
                "You encounter a friendly wizard who grants you a wish. Your journey ends magically.",
                "A mysterious sorcerer offers you three magical gifts to choose from!",
                "An ancient mage teaches you powerful spells before vanishing!",
              ];
              return {
                id: "wizard",
                text: wizardOutcomes[
                  Math.floor(Math.random() * wizardOutcomes.length)
                ],
              };
            }
          },
        };
      } else if (choices.action === "window") {
        return {
          id: "garden",
          text: "You look out the window and see a beautiful garden. Do you want to jump? [jump]",
          choices: {
            jump: ["yes", "no"],
          } as Record<string, string[]>,
          next: (choices) => {
            if (choices.jump === "yes") {
              const jumpOutcomes = [
                "You jump down and land safely in soft bushes. Freedom at last!",
                "You leap gracefully and roll to safety in a flower bed!",
                "You tumble into a pile of leaves - what a soft landing!",
              ];
              return {
                id: "bushes",
                text: jumpOutcomes[
                  Math.floor(Math.random() * jumpOutcomes.length)
                ],
              };
            } else {
              const searchOutcomes = [
                "You decide to look for another way out. After searching, you find a hidden key!",
                "You explore carefully and discover a secret passage behind a bookshelf!",
                "Your thorough search reveals a trap door leading to freedom!",
              ];
              return {
                id: "search",
                text: searchOutcomes[
                  Math.floor(Math.random() * searchOutcomes.length)
                ],
              };
            }
          },
        };
      }
      return null;
    },
  };

  // Test underscore connector
  const connectorTestStory: StoryNode = {
    id: "test",
    text: "You have [fight_style]_fighting_style. You prefer [weapon]_weapons.",
    choices: {
      fight_style: ["aggressive", "defensive"],
      weapon: ["sword", "bow"],
    },
    next: (choices) => {
      const battleOutcomes = [
        `With your ${choices.fight_style} fighting style and ${choices.weapon} weapons, you are ready for battle!`,
        `Your ${choices.fight_style} approach with ${choices.weapon} weapons makes you a formidable warrior!`,
        `The combination of ${choices.fight_style} tactics and ${choices.weapon} weapons strikes fear into your enemies!`,
      ];
      return {
        id: "result",
        text: battleOutcomes[Math.floor(Math.random() * battleOutcomes.length)],
      };
    },
  };

  // Alternative example: Character creation
  const characterStory: StoryNode = {
    id: "character",
    text: "Welcome adventurer! Choose your class: [class].",
    choices: {
      class: ["warrior", "mage", "rogue"],
    },
    next: (choices) => {
      const classDescriptions = {
        warrior:
          "As a warrior, you receive a mighty sword and heavy armor. Choose your fighting style: [style].",
        mage: "As a mage, you receive a magical staff and spell book. Choose your school of magic: [school].",
        rogue:
          "As a rogue, you receive daggers and lockpicks. Choose your specialty: [specialty].",
      };

      const text =
        classDescriptions[choices.class as keyof typeof classDescriptions];

      if (choices.class === "warrior") {
        return {
          id: "warrior-path",
          text,
          choices: {
            style: ["aggressive", "defensive"],
          } as Record<string, string[]>,
          next: (choices) => {
            if (choices.style === "aggressive") {
              const aggressiveOutcomes = [
                "You charge into battle with fury! Your enemies flee in terror.",
                "Your berserker rage overwhelms all who face you!",
                "You become a whirlwind of steel and fury!",
              ];
              return {
                id: "aggressive-end",
                text: aggressiveOutcomes[
                  Math.floor(Math.random() * aggressiveOutcomes.length)
                ],
              };
            } else {
              const defensiveOutcomes = [
                "You become an impenetrable fortress! No foe can breach your defenses.",
                "Your shield wall is legendary - arrows bounce harmlessly off!",
                "You stand unmovable like a mountain of steel!",
              ];
              return {
                id: "defensive-end",
                text: defensiveOutcomes[
                  Math.floor(Math.random() * defensiveOutcomes.length)
                ],
              };
            }
          },
        };
      } else if (choices.class === "mage") {
        return {
          id: "mage-path",
          text,
          choices: {
            school: ["fire", "ice"],
          } as Record<string, string[]>,
          next: (choices) => {
            if (choices.school === "fire") {
              const fireOutcomes = [
                "You master the destructive power of flames! The world burns at your command.",
                "Your fireballs illuminate the darkest dungeons as enemies scatter!",
                "You become a living inferno, channeling the power of dragons!",
              ];
              return {
                id: "fire-end",
                text: fireOutcomes[
                  Math.floor(Math.random() * fireOutcomes.length)
                ],
              };
            } else {
              const iceOutcomes = [
                "You command the freezing winds of winter! Everything freezes at your touch.",
                "Your ice storms create beautiful yet deadly crystalline landscapes!",
                "You wield the eternal cold, stopping time itself with frost!",
              ];
              return {
                id: "ice-end",
                text: iceOutcomes[
                  Math.floor(Math.random() * iceOutcomes.length)
                ],
              };
            }
          },
        };
      } else {
        return {
          id: "rogue-path",
          text,
          choices: {
            specialty: ["thief", "assassin"],
          } as Record<string, string[]>,
          next: (choices) => {
            if (choices.specialty === "thief") {
              const thiefOutcomes = [
                "You become a master of theft and deception! No treasure is safe from you.",
                "Your nimble fingers can pick any lock and pocket any coin!",
                "You move like smoke through the night, leaving no trace behind!",
              ];
              return {
                id: "thief-end",
                text: thiefOutcomes[
                  Math.floor(Math.random() * thiefOutcomes.length)
                ],
              };
            } else {
              const assassinOutcomes = [
                "You strike from the shadows with deadly precision! Your targets never see you coming.",
                "Your blade whispers death in the darkness, swift and silent!",
                "You become the phantom that kings fear most in their sleep!",
              ];
              return {
                id: "assassin-end",
                text: assassinOutcomes[
                  Math.floor(Math.random() * assassinOutcomes.length)
                ],
              };
            }
          },
        };
      }
    },
  };

  return (
    <div className="min-h-screen bg-black p-4 sm:p-6 md:p-8 text-white">
      <div
        className={cn(
          "mx-auto space-y-4 sm:space-y-6",
          "max-w-full md:max-w-[650px]"
        )}
      >
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          <div className={cn("transition-all", "lg:col-span-2")}>
            <div className="bg-gray-900 p-4 sm:p-6 rounded-lg">
              {isLoaded && initialStory && (
                <StoryWrapper
                  initialStory={initialStory}
                  className="text-base sm:text-lg leading-relaxed"
                  charSpeed={5}
                  wordSpeed={60}
                />
              )}
            </div>
          </div>
          <div className="lg:col-span-1 space-y-2">
            <PlayerStatusBar />
            <div className="flex flex-row-reverse pr-2">
              <SaveLoadMenu />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
